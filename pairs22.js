const start22=pairs15.length
refs15[210]='https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8a99d6d6-fd9e-45bb-b1bf-48c7f761232a'
refs15[211]='https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0e60aa4b-72c2-4ef4-ab01-c9cf94240ff1'
for(const s of ['nirmatrelvir/ritonavir','nirmatrelvir / ritonavir','nirmatrelvir and ritonavir','nirmatrelvir + ritonavir','nirmatrelvir-ritonavir'])aliases20[s]='paxlovid'
aliases20.tikosyn='dofetilide'
function add22(a,list,description,id){
 for(const b of list.split('|')){
 if(pairs15.some(p=>(p.a===a&&p.b===b)||(p.a===b&&p.b===a)))throw Error('Duplicate pair')
 pair15(a,b,description+' Verify actual exposure and timing with a prescriber or pharmacist. Do not change treatment from this alert.',id)
 }
}
const pax22=(names,desc)=>add22('paxlovid',names,desc,210)
pax22('alfuzosin|ranolazine|amiodarone|dronedarone|flecainide|propafenone|quinidine|lurasidone|pimozide|silodosin|eplerenone|ivabradine|dihydroergotamine|ergotamine|methylergonovine|lovastatin|simvastatin|voclosporin|lomitapide|ubrogepant|finerenone|suzetrigine|naloxegol|triazolam|flibanserin|tolvaptan','Priority review · US labeling lists concurrent use as contraindicated due to elevated drug exposure.')
pax22('carbamazepine|phenobarbital|primidone|phenytoin|rifampin|rifapentine','Priority review · contraindicated inducer. Reduced antiviral exposure is possible even after recent discontinuation.')
pax22('colchicine','Priority review · contraindicated in renal or hepatic impairment. Check organ function.')
pax22('sildenafil','Priority review · contraindicated for pulmonary arterial hypertension. Other indications also require review.')
pax22('midazolam','Priority review · oral use is contraindicated. Other routes also require review.')
pax22('eletriptan','Priority review · verify the contraindicated timing window in the US label.')
pax22('warfarin','INR may change in either direction. Review monitoring.')
pax22('rivaroxaban','Priority review · US label advises avoiding coadministration due to bleeding risk.')
pax22('dabigatran|apixaban','Bleeding risk. Check indication, dose and renal function.')
pax22('clonazepam|trazodone','Exposure may increase. Verify adverse effects and monitoring.')
pax22('bupropion','Exposure may decrease. Review response.')
pax22('voriconazole','Priority review · label advises avoiding coadministration. Antifungal exposure may decrease.')
pax22('ketoconazole|itraconazole|isavuconazonium sulfate','Azole exposure may increase. Check formulation, route and product labeling.')
add22('dofetilide','verapamil|cimetidine|trimethoprim|ketoconazole|hydrochlorothiazide|co-trimoxazole','Priority review · US labeling contraindicates coadministration. Verify formulation and QT risk.',211)
add22('dofetilide','prochlorperazine|dolutegravir|megestrol','Priority review · US labeling advises against this combination due to impaired renal drug transport.',211)
drugNames15.splice(0,drugNames15.length,...[...new Set(pairs15.flatMap(x=>[x.a,x.b]))].sort())
function names22(value){return (value||'').split(/[,;\n]/).map(mapped21)}
