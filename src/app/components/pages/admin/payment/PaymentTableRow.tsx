interface props {
  status : string;
  text:string;
}

export const PaymentTableRow = ({status,text}:props)=>{
  return (
    <div className="d-flex flex-column">
    {status == "Canceled" ? (
      <del>{text}</del>
    ) : (
      <>{text}</>
    )}
   </div>
   );
}
