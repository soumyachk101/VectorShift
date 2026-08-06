from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any
from collections import defaultdict, deque

app = FastAPI()

# Enable CORS for frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

def check_is_dag(nodes: List[Dict[str, Any]], edges: List[Dict[str, Any]]) -> bool:
    """
    Check if the graph formed by nodes and directed edges is a Directed Acyclic Graph (DAG)
    using Kahn's Topological Sort algorithm.
    """
    if not nodes:
        return True

    # Gather all node IDs
    node_ids = set(node.get('id') for node in nodes if 'id' in node)
    for edge in edges:
        if 'source' in edge:
            node_ids.add(edge['source'])
        if 'target' in edge:
            node_ids.add(edge['target'])

    if not node_ids:
        return True

    in_degree = {nid: 0 for nid in node_ids}
    adj_list = defaultdict(list)

    for edge in edges:
        src = edge.get('source')
        tgt = edge.get('target')
        if src and tgt:
            adj_list[src].append(tgt)
            in_degree[tgt] += 1

    # Queue of nodes with in-degree 0
    queue = deque([nid for nid, deg in in_degree.items() if deg == 0])
    visited_count = 0

    while queue:
        curr = queue.popleft()
        visited_count += 1

        for neighbor in adj_list[curr]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    # If visited_count equals total nodes, no cycle exists -> DAG!
    return visited_count == len(node_ids)


@app.post('/pipelines/parse')
async def parse_pipeline(request: Request):
    data = await request.json()
    nodes = data.get('nodes', [])
    edges = data.get('edges', [])

    num_nodes = len(nodes)
    num_edges = len(edges)
    is_dag = check_is_dag(nodes, edges)

    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': is_dag
    }
