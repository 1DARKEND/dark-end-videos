// Uso: node gerar.js <pasta com node_modules/@fontsource> <saida.pdf>
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,fdir,out]=process.argv;
const face=(p,n,w)=>`@font-face{font-family:"${n}";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(fdir,`node_modules/@fontsource/${p}/files/${p}-latin-${w}-normal.woff2`)).toString('base64')})}`;
const dias=[
{c:'#B3123F',tipo:'Vídeo (Reels)',t:'Antes e depois',por:'Mostra seu trabalho em segundos. É o post que responde "será que ela é boa?".',
 r:[['0 a 2 s','Close na unha antes, sem esmalte.','Olha como ela chegou'],['2 a 7 s','Três cortes rápidos: lixando, cutilando, esmaltando.','Cutícula, forma e cor'],['7 a 12 s','Mão pronta, girando devagar perto da janela.','E olha como ela saiu'],['12 a 15 s','Mão parada segurando um copo ou a bolsa.','Quer a sua? Me chama']],
 dica:'Peça autorização à cliente antes de filmar. Só a mão já basta.',
 l:'Ela chegou querendo "só dar uma arrumadinha". Saiu assim. 💅\n\nCor: [nome do esmalte]\nServiço: [pé e mão / gel / alongamento]\n\nQual cor você faria? Me conta aqui.\nPara marcar, é só me chamar no WhatsApp. O link está na bio.\n\n#manicure[suacidade] #unhas[seubairro]',
 mq:'Para a cliente do vídeo, no mesmo dia',m:'Oi, [nome]! Amei fazer sua unha hoje 😍 Postei o resultado, olha lá: [link]. Se quiser repostar, me marca que eu reposto também!'},
{c:'#E4572E',tipo:'Stories (3 telas)',t:'A cliente escolhe a cor',por:'Votar é fácil, então mais gente participa. E quem votou vira uma conversa pronta para você puxar.',
 r:[['Tela 1','Foto de dois esmaltes lado a lado, com enquete.','Qual combina com esta semana? A ou B'],['Tela 2','Vídeo curto passando as duas cores, uma em cada unha.','Olha as duas na unha'],['Tela 3, à noite','Resultado da votação e caixinha de perguntas.','Deu [cor]! Quem vai querer?']],
 dica:'Abra a lista de quem votou e mande a mensagem da próxima página só para quem já é cliente ou já falou com você.',
 l:'Se quiser postar também no feed:\n\nVocês votaram e deu [cor]! ❤️\n\nJá separei o vidrinho aqui na mesa. Quem votou nela e vai fazer esta semana?\n\nMe chama no WhatsApp e escolhe seu horário.',
 mq:'Para quem votou na enquete',m:'Oi, [nome]! Vi que você votou na cor [cor] 😄 Ela está aqui na minha mesa. Quer fazer esta semana? Tenho [dia] às [hora] ou [dia] às [hora].'},
{c:'#1F5FBF',tipo:'Carrossel (5 imagens)',t:'Por que o esmalte descasca',por:'Dica útil é o que a pessoa salva e manda para a amiga. E mostra que você entende do assunto.',
 r:[['Imagem 1','Foto de unha com esmalte lascado.','Seu esmalte não dura? Pode ser isto'],['Imagem 2','Mão lavando louça.','1. Louça sem luva: água e detergente desgastam o esmalte'],['Imagem 3','Unha abrindo uma latinha.','2. Usar a unha como ferramenta: a ponta lasca primeiro'],['Imagem 4','Vidro de álcool ou acetona.','3. Produto forte sem luva: tira o brilho e resseca'],['Imagem 5','Sua mesa ou você sorrindo.','Salva para lembrar. E me chama para renovar']],
 dica:'Sem tempo para fotos? Escreva as frases sobre um fundo liso de cor forte. Funciona igual.',
 l:'"Fiz ontem e já descascou!" 😩\n\nMuitas vezes não é o esmalte, é a rotina. Três cuidados que ajudam:\n\n🧤 Luva para lavar louça e limpar a casa\n🔑 Nada de abrir latinha com a unha\n💧 Creme nas mãos e óleo na cutícula\n\nSalva este post e manda para aquela amiga que vive reclamando.',
 mq:'Para a cliente, dois dias depois de atender',m:'Oi, [nome]! Como está a unha? 💅 Uma dica para durar mais: use luva na louça e passe um óleo na cutícula à noite. Qualquer coisa, me chama!'},
{c:'#0E7C66',tipo:'Vídeo (Reels)',t:'Bastidor da limpeza',por:'Muita cliente tem medo de alicate mal cuidado e não pergunta. Mostre antes que ela precise perguntar.',
 r:[['0 a 3 s','Você na mesa, antes de a cliente chegar.','O que eu faço antes de você sentar aqui'],['3 a 8 s','Limpando a mesa e lavando o material.','Limpo tudo entre uma cliente e outra'],['8 a 13 s','Abrindo na câmera o alicate embalado e a lixa nova.','Material separado para você'],['13 a 16 s','Cadeira vazia, mesa pronta.','Seu lugar está pronto']],
 dica:'Mostre só o que você realmente faz. Se ainda não esteriliza em autoclave, não diga que esteriliza.',
 l:'Unha bonita começa antes do esmalte.\n\nAntes de cada cliente eu:\n✔️ limpo a mesa\n✔️ separo lixa e palito novos\n✔️ preparo o alicate [conte como você faz]\n\nVocê costuma reparar nisso quando vai à manicure? Me conta aqui.',
 mq:'Para quem perguntou o preço e sumiu',m:'Oi, [nome]! Você me perguntou sobre [serviço] outro dia. Ficou alguma dúvida? Se quiser conhecer meu trabalho, tenho [dia] às [hora] livre. Posso reservar para você?'},
{c:'#7A2E8E',tipo:'Foto + Stories',t:'Horários da semana',por:'Muita gente quer marcar e deixa para depois. Mostrar os horários que restam facilita a decisão.',
 r:[['Foto do feed','Seu trabalho mais bonito da semana, em luz natural.','Sem texto na foto'],['Story 1','A mesma foto, com os horários escritos.','Ainda tenho: [dia] [hora], [dia] [hora]'],['Story 2','Repita quando um horário for preenchido.','Este já foi! Restou [dia] [hora]']],
 dica:'Só anuncie horário que está livre de verdade. Falsa urgência a cliente percebe.',
 l:'Agenda da semana aberta! 📅\n\nAinda tenho:\n▫️ [dia] às [hora]\n▫️ [dia] às [hora]\n▫️ [dia] às [hora]\n\nComenta "EU" ou me chama no WhatsApp que eu reservo o seu.\n\n📍 [bairro, cidade]',
 mq:'Para a cliente que não vem há mais de um mês',m:'Oi, [nome], tudo bem? Senti sua falta por aqui! 💛 Abri a agenda da semana e lembrei de você. Quer que eu guarde [dia] às [hora]? Se não der, me diz o melhor dia.'}];
const br=s=>s.replace(/\[[^\]]+\]/g,x=>`<mark>${x}</mark>`).replace(/\n/g,'<br>');
const foot=(a)=>`<footer>30 dias de conteúdo para manicure<span>${a}</span></footer>`;
const html=`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Amostra: 5 dias de conteúdo para manicure</title><style>
${face('bricolage-grotesque','B',800)}${face('figtree','F',400)}${face('figtree','F',600)}
@page{size:400px 760px;margin:0}*{box-sizing:border-box;margin:0}body{font:400 15px/1.45 F,"Noto Color Emoji",sans-serif;color:#25171C;-webkit-print-color-adjust:exact}
section{width:400px;height:760px;padding:30px 28px 50px;position:relative;overflow:hidden;break-after:page;background:#fff}section:last-child{break-after:auto}
h1,h2,h3{font-family:B;line-height:1.08;text-wrap:balance}h2{font-size:29px}h3{font-size:18px;margin:20px 0 8px;color:var(--c)}
.top{display:flex;gap:16px;align-items:center;margin-bottom:14px}.nail{background:var(--c);border-radius:50% 50% 14px 14px/42% 42% 14px 14px;color:#fff;font-family:B;display:flex;align-items:flex-end;justify-content:center;flex:none}
.top .nail{width:54px;height:80px;font-size:28px;padding-bottom:8px}.tipo{font-weight:600;color:var(--c);margin-bottom:3px}
.r{padding:8px 0;border-top:1px solid #E6DADF}.r b{font-weight:600;color:var(--c)}.r i{font-style:normal;font-weight:600;display:block}
.dica{margin-top:12px;padding-top:12px;border-top:1px solid #E6DADF;font-size:14px}.dica b{font-weight:600}
.box{background:color-mix(in srgb,var(--c) 8%,#fff);border-radius:14px;padding:15px 17px}.box.w{background:#E3F6E1;border-radius:14px 14px 14px 3px}
mark{background:none;color:var(--c);font-weight:600}.q{margin-bottom:8px}
footer{position:absolute;left:28px;right:28px;bottom:18px;font-size:12px;color:#75626A;display:flex;justify-content:space-between}
.cap{background:#2B0F1A;color:#fff;padding:52px 28px}.cap h1{font-size:47px}.cap p{font-size:18px;margin-top:18px;color:#F0DCE3}
.mao{position:absolute;bottom:0;left:22px;right:22px;display:flex;gap:9px;align-items:flex-end}.mao .nail{flex:1;border-radius:50% 50% 0 0/80px 80px 0 0;font-size:26px;padding-bottom:22px}
ol{padding-left:22px}li{margin:11px 0}li::marker{font-family:B;color:var(--c)}</style>
<section class="cap"><h1>5 dias de conteúdo para manicure</h1><p>O que postar, o que escrever e o que mandar para a cliente voltar. Amostra grátis.</p>
<div class="mao">${dias.map((d,i)=>`<div class="nail" style="--c:${d.c};height:${[230,300,335,305,215][i]}px">${i+1}</div>`).join('')}</div></section>
<section style="--c:#B3123F"><h2>Como usar</h2><ol><li>Faça um dia por vez. Cada dia tem um post, uma legenda e uma mensagem de WhatsApp.</li><li>Troque o que está <mark>[entre colchetes]</mark> pelos seus dados.</li><li>Grave com o celular em pé, perto de uma janela, com a lente limpa.</li><li>Use fotos do seu próprio trabalho. A cliente quer ver o que você faz.</li><li>Se pular um dia, siga do ponto em que parou.</li></ol>
<h3>Os 5 dias</h3>${dias.map((d,i)=>`<div class="r"><b style="color:${d.c}">Dia ${i+1}</b> &nbsp;${d.t}</div>`).join('')}${foot('Amostra')}</section>
${dias.map((d,i)=>`<section style="--c:${d.c}"><div class="top"><div class="nail">${i+1}</div><div><div class="tipo">${d.tipo}</div><h2>${d.t}</h2></div></div><p>${d.por}</p><h3>Passo a passo</h3>${d.r.map(([a,b,c])=>`<div class="r"><b>${a}.</b> ${b}<i>${c==='Sem texto na foto'?c:`Texto: “${br(c)}”`}</i></div>`).join('')}<div class="dica"><b>Atenção:</b> ${d.dica}</div>${foot('Dia '+(i+1))}</section>
<section style="--c:${d.c}"><h3 style="margin-top:0">Legenda pronta</h3><div class="box">${br(d.l)}</div><h3>Mensagem de WhatsApp</h3><p class="q">${d.mq}</p><div class="box w">${br(d.m)}</div>${foot('Dia '+(i+1))}</section>`).join('')}
<section class="cap"><h1 style="font-size:40px">Gostou? Faltam 25 dias.</h1><p>O kit completo traz 30 dias de posts, legendas, roteiros e mensagens, no mesmo formato desta amostra.</p><p style="font:800 44px B;color:#fff">R$ 19,90</p><p>Pagamento único, preço de lançamento.</p><p style="color:#fff;font-weight:600">Para garantir o seu, responda QUERO na conversa em que você recebeu este PDF.</p></section>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:400,height:760}});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);
console.log(await p.evaluate(()=>[...document.querySelectorAll('section')].map((s,i)=>{const f=s.querySelector('footer');if(!f)return'';const e=f.previousElementSibling.getBoundingClientRect().bottom-f.getBoundingClientRect().top;return e>-6?`ESTOURO pág ${i+1}: ${e}`:''}).filter(Boolean)));
await p.pdf({path:out,preferCSSPageSize:true,printBackground:true});await b.close()})();
