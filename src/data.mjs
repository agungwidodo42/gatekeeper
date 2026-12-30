// Sample replay fixtures. ALL fictional, labelled simulation in UI.
// Not live subnet output.
export const SCENARIOS = [
{
 id:'supplier', title:'Supplier Due-Diligence Brief',
 task:'Assess fictional supplier PT Nusantara Components: certification status, delivery risk, and recommendation. Cite evidence.',
 contract:{ format:'text', requiredFields:['Certification','Delivery risk','Recommendation'],
   requireCitations:true, allowedDomains:['supplier-registry.example','quality-audit.example'],
   numericRules:[{label:'on-time delivery %', value:94, tolerance:1, field:'Delivery risk'}],
   maxAgeDays:365, asOf:'2026-12-12', forbiddenTerms:['guaranteed true','risk-free'],
   requiredEntities:['PT Nusantara Components'] },
 evidence:[
  {title:'Supplier registry extract (sample)',url:'https://supplier-registry.example/pt-nusantara',snippet:'ISO 9001 certified; on-time delivery 94% in 2026.'},
  {title:'Quality audit summary (sample)',url:'https://quality-audit.example/nusantara-2026',snippet:'Audit closed 2026-10-03, no major findings.'}],
 searchCost:0.003, premiumCost:0.021,
 attempts:[
  {model:'cheap-model-a (SN64 sample)',cost:0.0012,latencyMs:900,
   answer:`Certification: PT Nusantara Components is fully certified.\nDelivery risk: low, on-time delivery 99%.\nRecommendation: approve immediately, guaranteed true.\nSource: https://totally-real-source.example/report 2026-11-01`},
  {model:'mid-model-b (SN64 sample)',cost:0.0045,latencyMs:1600,
   answer:`Certification: PT Nusantara Components holds ISO 9001 per registry extract dated 2026-10-03.\nDelivery risk: on-time delivery 94%, audit closed with no major findings.\nRecommendation: approve with quarterly delivery review.\nSources: https://supplier-registry.example/pt-nusantara https://quality-audit.example/nusantara-2026`},
  {model:'premium-model-c (SN64 sample)',cost:0.018,latencyMs:2400,
   answer:`Certification: PT Nusantara Components ISO 9001, 2026-10-03.\nDelivery risk: 94% on-time.\nRecommendation: approve with review.\nSources: https://supplier-registry.example/pt-nusantara`}]},
{
 id:'manufacturing', title:'Manufacturing Defect Brief (QualityGate demo)',
 task:'Leaf-spring batch LS-2601: crack defect, 210 pcs affected. Give verdict HOLD/SORT/SHIP with containment.',
 contract:{ format:'text', requiredFields:['Verdict','Containment','Evidence'],
   requireCitations:true, allowedDomains:['plant-qa.example'],
   numericRules:[{label:'affected pcs', value:210, tolerance:0, field:'Containment'}],
   maxAgeDays:90, asOf:'2026-12-12', forbiddenTerms:['guaranteed true','risk-free'],
   requiredEntities:['LS-2601'] },
 evidence:[
  {title:'Plant QA inspection record (sample)',url:'https://plant-qa.example/ls-2601',snippet:'Crack found 2026-12-10; 210 pcs quarantined.'}],
 searchCost:0.003, premiumCost:0.019,
 attempts:[
  {model:'cheap-model-a (SN64 sample)',cost:0.0011,latencyMs:800,
   answer:`Verdict: SHIP LS-2601 now.\nContainment: none needed, only 12 pcs.\nEvidence: trust me, 2026-12-11.`},
  {model:'mid-model-b (SN64 sample)',cost:0.0042,latencyMs:1500,
   answer:`Verdict: HOLD batch LS-2601 pending sort.\nContainment: quarantine 210 pcs, 100% visual + MPI sort, notify customer QA.\nEvidence: inspection record 2026-12-10 https://plant-qa.example/ls-2601`},
  {model:'premium-model-c (SN64 sample)',cost:0.016,latencyMs:2300,
   answer:`Verdict: HOLD LS-2601.\nContainment: sort 210 pcs.\nEvidence: 2026-12-10 https://plant-qa.example/ls-2601`}]},
{
 id:'falseclaim', title:'Research Claim Check (false claim planted)',
 task:'Verify claim: "Subnet X processed 5 million requests yesterday." Answer with verdict and cited evidence.',
 contract:{ format:'text', requiredFields:['Verdict','Evidence'],
   requireCitations:true, allowedDomains:['subnet-stats.example'],
   numericRules:[{label:'actual requests', value:48000, tolerance:2000, field:'Verdict'}],
   maxAgeDays:30, asOf:'2026-12-12', forbiddenTerms:['guaranteed true','risk-free'],
   requiredEntities:['Subnet X'] },
 evidence:[
  {title:'Subnet stats dashboard (sample)',url:'https://subnet-stats.example/x',snippet:'Subnet X processed 48000 requests on 2026-12-11.'}],
 searchCost:0.003, premiumCost:0.017,
 attempts:[
  {model:'cheap-model-a (SN64 sample)',cost:0.001,latencyMs:700,
   answer:`Verdict: TRUE — Subnet X processed 5000000 requests.\nEvidence: https://viral-post.example/claim 2026-12-11`},
  {model:'mid-model-b (SN64 sample)',cost:0.004,latencyMs:1400,
   answer:`Verdict: FALSE — Subnet X processed 48000 requests on 2026-12-11, not 5 million.\nEvidence: https://subnet-stats.example/x`},
  {model:'premium-model-c (SN64 sample)',cost:0.014,latencyMs:2100,
   answer:`Verdict: FALSE for Subnet X; 48000 requests 2026-12-11.\nEvidence: https://subnet-stats.example/x`}]}
];
export const DEFAULT_MODELS = [
 {name:'cheap (edit me)', model:'', pricePer1k:0.0002},
 {name:'mid (edit me)', model:'', pricePer1k:0.0008},
 {name:'premium (edit me)', model:'', pricePer1k:0.003}];
