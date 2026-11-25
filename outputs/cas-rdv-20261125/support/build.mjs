import fs from 'node:fs/promises';
import {Workbook, SpreadsheetFile} from '@oai/artifact-tool';
const out = new URL('../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const cases = [
 {file:'creer_rendez_vous',title:'Créer un rendez-vous',goal:'Enregistrer un nouveau rendez-vous pour un patient.',pre:'Le patient concerné est déjà enregistré.',data:'Patient concerné, date et heure du rendez-vous.',trigger:'Le kinésithérapeute demande la création d’un rendez-vous.',result:'Le rendez-vous est enregistré et associé au patient.',steps:[
 ['Demande le formulaire de création.','Affiche le formulaire de création.'],
 ['Sélectionne le patient et saisit la date et l’heure.','Permet la saisie des informations.'],
 ['Valide le formulaire.','Vérifie les informations saisies.'],
 ['','Enregistre le rendez-vous et l’associe au patient.'],
 ['','Confirme la création et affiche le rendez-vous.']
 ]},
 {file:'modifier_rendez_vous',title:'Modifier un rendez-vous',goal:'Mettre à jour la date et l’heure d’un rendez-vous.',pre:'Le rendez-vous à modifier existe déjà.',data:'Rendez-vous sélectionné, nouvelle date et nouvelle heure.',trigger:'Le kinésithérapeute souhaite modifier un rendez-vous.',result:'La date et l’heure du rendez-vous sont mises à jour.',steps:[
 ['Demande la liste des rendez-vous.','Retrouve et affiche les rendez-vous.'],
 ['Sélectionne un rendez-vous à modifier.','Affiche le formulaire avec les informations actuelles.'],
 ['Modifie la date et l’heure, puis valide.','Vérifie les informations saisies.'],
 ['','Enregistre les modifications du rendez-vous.'],
 ['','Confirme la modification et affiche le rendez-vous mis à jour.']
 ]},
 {file:'supprimer_rendez_vous',title:'Supprimer un rendez-vous',goal:'Retirer un rendez-vous enregistré dans l’application.',pre:'Le rendez-vous à supprimer existe déjà.',data:'Rendez-vous sélectionné et confirmation de suppression.',trigger:'Le kinésithérapeute souhaite supprimer un rendez-vous.',result:'Le rendez-vous est supprimé et la liste est mise à jour.',steps:[
 ['Demande la liste des rendez-vous.','Retrouve et affiche les rendez-vous.'],
 ['Sélectionne un rendez-vous et demande sa suppression.','Demande la confirmation de suppression.'],
 ['Confirme la suppression.','Vérifie que le rendez-vous existe.'],
 ['','Supprime le rendez-vous.'],
 ['','Confirme la suppression et affiche la liste mise à jour.']
 ]}
];
for (const c of cases) {
 const wb=Workbook.create(); const sh=wb.worksheets.add('Description'); sh.showGridLines=false;
 sh.getRange('A1:C23').format.font={name:'Arial',size:11,color:'#243247'};
 sh.getRange('A1:C23').format.verticalAlignment='center';
 sh.getRange('A1:A23').format.columnWidth=25;
 sh.getRange('B1:C23').format.columnWidth=48;
 sh.getRange('A2').values=[[c.title]];
 sh.getRange('A2').format.font={name:'Arial',size:16,bold:true,color:'#183153'};
 sh.getRange('A2:C2').format.rowHeight=32;
 const info=[['Objectif',c.goal],['Acteur principal','Kinésithérapeute, seul utilisateur de l’application.'],['Précondition',c.pre],['Déclencheur',c.trigger],['Données utilisées',c.data],['Hypothèse du scénario','Les informations sont valides et l’opération réussit.']];
 for(let i=0;i<info.length;i++) {
  const r=i+4; sh.getRange(`A${r}`).values=[[info[i][0]]];
  sh.getRange(`B${r}:C${r}`).merge(); sh.getRange(`B${r}`).values=[[info[i][1]]];
  sh.getRange(`A${r}:C${r}`).format.rowHeight=34;
  sh.getRange(`A${r}:C${r}`).format.wrapText=true;
  sh.getRange(`A${r}`).format.font.bold=true;
  if(i%2===0) sh.getRange(`A${r}:C${r}`).format.fill='#F0F4F8';
 }
 sh.getRange('A11').values=[['Scénario nominal']]; sh.getRange('A11').format.font.bold=true;
 sh.getRange('A12:C12').values=[['Étape','Action du kinésithérapeute','Réponse de l’application']];
 sh.getRange('A12:C12').format={fill:'#244568',font:{name:'Arial',size:11,bold:true,color:'#FFFFFF'},rowHeight:30};
 sh.getRange('A12:C12').format.horizontalAlignment='center';
 sh.getRange('A13:C17').values=c.steps.map((x,i)=>[i+1,...x]);
 sh.getRange('A13:C17').format.wrapText=true;
 sh.getRange('A13:C17').format.rowHeight=51;
 sh.getRange('A13:A17').format.horizontalAlignment='center';
 for(const r of [13,15,17])sh.getRange(`A${r}:C${r}`).format.fill='#F0F4F8';
 sh.getRange('A19').values=[['Résultat attendu']]; sh.getRange('A19').format.font.bold=true;
 sh.getRange('B19:C19').merge(); sh.getRange('B19').values=[[c.result]];
 sh.getRange('A19:C19').format.wrapText=true; sh.getRange('A19:C19').format.rowHeight=40;
 wb.recalculate();
 console.log(c.file, (await wb.inspect({kind:'table',range:'Description!A12:C17',include:'values',tableMaxRows:6,tableMaxCols:3,maxChars:2200})).ndjson);
 const png=await wb.render({sheetName:'Description',range:'A1:C20',scale:1,format:'png'});
 await fs.writeFile(`${out}/support/${c.file}.png`,new Uint8Array(await png.arrayBuffer()));
 await (await SpreadsheetFile.exportXlsx(wb)).save(`${out}/${c.file}.xlsx`);
}
