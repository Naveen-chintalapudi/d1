// console.log(document.getElementById('heading1'))
// document.getElementById('heading1').innerHTML='This is heading 1'
// document.getElementById('heading2').innerHTML='This is heading 2'
// document.getElementById('heading3').innerHTML='This is heading 3'

// var allHeading=document.getElementsByClassName('heading');
// console.log(allHeading);

// allHeading[0].innerHTML='This is Heading 2.1'
// allHeading[1].innerHTML='This is Heading 2.2'
// allHeading[2].innerHTML='This is Heading 2.3'

// for(i=0;i<=allHeading.length-1;i++){
//     allHeading[i].innerHTML=`This is heading ${i+1}`
// }

// var arr=['sai','sai@gmail,com',24,'male'];

// var tableData=document.getElementsByClassName('data');

// for(i=0;i<=tableData.length-1;i++){
//     tableData[i].innerHTML=`${arr[i]}`
// }




// var allSpan =document.getElementsByTagName('span');
// allSpan[0].innerHTML='this is span 1'
// allSpan[1].innerHTML='this is span 2'
// allSpan[2].innerHTML='this is span 3'

// var allHeading = document.getElementsByTagName('h1');
// allHeading[0].innerHTML='this is heading1'
// allHeading[1].innerHTML='this is heading2'
// allHeading[2].innerHTML='this is heading3'

// var alldiv=document.getElementsByTagName('div');
// alldiv[0].innerHTML='this is div tag 1'
// alldiv[1].innerHTML='this is div tag 2'
// alldiv[2].innerHTML='this is div tag 3'


// var alltext=document.getElementsByName('text');
// alltext[0].innerHTML='this is text 1'
// alltext[1].innerHTML='this is text 2'
// alltext[2].innerHTML='this is text 3'

document.querySelector('span').innerHTML='this is span by using tag name'
document.querySelector('#heading').innerHTML='this is heading by using id'
document.querySelector('.container').innerHTML='this is container by using class'

var allTags=document.querySelectorAll('span');
allTags[0].innerHTML='this is span tag by using querysel all 1'
allTags[1].innerHTML='this is span tag by using querysel all 2'


var allById=document.querySelectorAll('#heading');
allById[0].innerHTML='this is heading by using queryselectorALL 1'
allById[2].innerHTML='this is heading by using queryselectorALL 2'

var allByClass=document.querySelectorAll('.container');
allByClass[0].innerHTML='this is container class name sb7u using queryselector all 1'
allByClass[2].innerHTML='this is container class name sb7u using queryselector all 2'







