/* Two charts from Rabbi Singer's site, laid out again for a phone. For him to check. */
{const K=['Matthew','Mark','Luke','John'],R=[
['Who carried the cross?','Simon|27:32','Simon|15:21','Simon|23:26','Jesus, alone|19:17'],
['What day was it?','The first day of Passover|26:20-30','The first day of Passover|14:17-25','The first day of Passover|22:14-23','The day before Passover|13:1, 18:28, 19:14'],
['What time was he crucified?','Not said|','9 in the morning|15:25','Not said|','After noon|19:14-15'],
['What were his last words?','“My God, my God, why hast Thou forsaken me?”|27:46','“My God, my God, why hast Thou forsaken me?”|15:34','“Into Thy hands I commend my spirit”|23:46','“It is finished”|19:30'],
['Did one of the thieves believe in him?','No, both mocked him|27:44','No, both mocked him|15:32','Yes, one did|23:39-41','Not said|'],
['Who prepared the spices, and when?','Not said|','Women, after the Sabbath|16:1','Women, before the Sabbath|23:56','Nicodemus, before the Sabbath|19:39'],
['Was the sun up when they came to the tomb?','It was getting light|28:1','Yes|16:2','Very early|24:1','No, it was still dark|20:1'],
['Who came to the tomb?','Two women|28:1','Three women|16:1','Four women or more|24:10','Mary Magdalene|20:1'],
['When was the stone moved?','While they were there|28:1-2','Before they came|16:4','Before they came|24:2','Before she came|20:1'],
['Who was at the tomb?','One angel|28:2','One young man|16:5','Two men|24:4','No one. Later, two angels|20:1-2, 12'],
['Where were the disciples told to go?','To Galilee|28:7','To Galilee|16:7','Stay in Jerusalem|24:49','Not said|'],
['Did the women tell anyone?','Yes|28:8','No, they were afraid|16:8','Yes|24:9','Yes|20:18'],
['Who saw him first?','The two women|28:9','Mary Magdalene|16:9','Two followers on the road to Emmaus|24:13','Mary Magdalene|20:14'],
['Could they touch him?','Yes|28:9','Not said|','Yes|24:39','No|20:17']];
const D=[['3319','Babylon rises','King Nebuchadnezzar begins to rule.'],
['3320','Babylon takes over Jerusalem','Jeremiah’s first count of 70 years starts here.','Jeremiah 25:12'],
['3338','The First Temple is destroyed','Jeremiah’s second count of 70 years starts here. So do the 490 years of Daniel.','Jeremiah 29:10',1],
['7 weeks','49 years','They lead to King Cyrus, whom Isaiah calls God’s anointed. He lets the Jews go home and rebuild.','Isaiah 45:1',2],
['3408','The Second Temple is built','The second count of 70 years ends.'],
['62 weeks','434 years','The city stands again, in troubled times. At the end an anointed one, a high priest, is cut off.','Daniel 9:25-26',2],
['1 week','The last 7 years','In the middle comes the war with Rome, in the year 66. The army of Vespasian and Titus destroys the city.','Daniel 9:26-27',2],
['3829','The Second Temple is destroyed','490 years after the First. Daniel’s seventy weeks are complete.','Daniel 9:24',1]];
window.CHARTS={
gospels:'<div class="gsp">'+R.map(r=>`<section><h3>${r[0]}</h3><dl>${K.map((k,i)=>{const[a,v]=r[i+1].split('|');return`<div${a==='Not said'?' class="no"':''}><dt>${k}</dt><dd>${a}${v?`<small>${v}</small>`:''}</dd></div>`}).join('')}</dl></section>`).join('')+'</div>',
daniel:'<ol class="dan">'+D.map(d=>`<li${d[4]?` class="k${d[4]}"`:''}><b>${d[0]}</b><div><strong>${d[1]}</strong><p>${d[2]}${d[3]?` <small>${d[3]}</small>`:''}</p></div></li>`).join('')+'</ol>'}}
