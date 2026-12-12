from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]
def aplicar_gate_auditoria(source):
 source=re.sub(r'/\* pf-audit-worker-gate-start \*/[\s\S]*?/\* pf-audit-worker-gate-end \*/\n?','',source)
 return (ROOT/'automacao/auditoria_worker_gate.js').read_text(encoding='utf-8-sig').rstrip()+'\n'+source
