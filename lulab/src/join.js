if($('.copy-mail')){
 const address=$('.recruit .address'), feedback=$('.mail-status')
 let clear
 $('.copy-mail').onclick=async()=>{
  const en=root.lang==='en'
  try{
   await navigator.clipboard.writeText(address.textContent)
   feedback.textContent=en?'Copied':'已复制'
  }catch{
   const range=document.createRange()
   range.selectNodeContents(address)
   const selection=window.getSelection()
   selection.removeAllRanges()
   selection.addRange(range)
   feedback.textContent=en?'Select and copy the address':'请手动复制邮箱'
  }
  clearTimeout(clear)
  clear=setTimeout(()=>feedback.textContent='',3000)
 }
}