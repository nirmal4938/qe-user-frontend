import { useEffect, useState } from "react";
import { useStripe } from "@stripe/react-stripe-js";
import {
  useGetAllSubscriptionListQuery,
  useCheckoutMutation,
  useLazyGetSubscriptionPriceQuery,
  useGetSubscriptionListQuery
} from "../../../services/SubscriptionApi";

const Pricing = () => {
  const [subData, setSubData] = useState([]);   
  const { data, isError, isLoading, isSuccess, error } = useGetAllSubscriptionListQuery();
    
  useEffect(() => {
    if (isError) {
      if (error.data) {
        console.log(error.data.message);
      } else {
        console.log(error.error);
      }
    }
  }, [isError, error]);

  useEffect(() => {
    if (isSuccess) {
      console.log(data.data);
      setSubData(data.data);
    }
  }, [isSuccess, data]);

  if (isLoading) {
    return <>Loading</>;
  }
/* 
  const handleCheckout = async (subscription_id, price_id) => {
 
    await checkout({
        subscription_id: subscription_id,
        price_id: price_id,
        check
    });  
  }; */
  return (
    <>
      <section id="pricing" className="pricing">
        <h2 className="mb-4 mt-2">Subscriptions</h2>
        <div className="container">
          <div className="row">
            {subData.map((e, index) => {
              console.log("eeeeeeeeeee", e)
            return(
               <div key={index}  className="col-lg-4 col-md-6 mb-3">
                <SubscriptionCard {...e} />
              {/*     <div className="box">
                      <h3>{e.subscription_name}</h3>
                      <h4><sup>$</sup>{e.price_value}<span> / {e.period}</span></h4>
                      <div className="post__content" dangerouslySetInnerHTML={{ __html: e.head_description }}></div>
                    <div className="btn-wrap">
                        <button  onClick={() => handleCheckout(e.uuid, e.price_uuid)} className="btn-buy">Buy Now</button>
                    </div>
                  </div> */}
            </div>
            )} )}
          </div>

        </div>
        <div className="row mt-4">
          <div className="col text-center">
            <a href="#/" className="btn-buy btn-lg btn-semi-black">View All</a>
          </div>
        </div>
      </section> 
    </>
  );
};

const SubscriptionCard = (props) => {
  const {
    uuid,
    subscription_name,
    description,
    head_description,
    exam,
    price: subPrice,
  } = props;
  const [check, setCheck] = useState(false);
  const [type, setType] = useState("monthly");
  const [checkout, { isError, isSuccess, isLoading, error, data }] =
    useCheckoutMutation();
  const [price, setPrice] = useState(subPrice[0].price);
  const [getPrice, subPriceResult] = useLazyGetSubscriptionPriceQuery();
  const stripe = useStripe();
  useEffect(() => {
    if (isError) {
      if (error.data) {
        console.log(error.data.message);
      } else {
        console.log(error.error);
      }
    }
  }, [isError, error]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const redirect = async (sessionId) => {
    const { error } = await stripe.redirectToCheckout({ sessionId });
    console.log(error);
  };

  useEffect(() => {
    getPrice({ type, uuid });
  }, [getPrice, type, uuid]);

  useEffect(() => {
    if (subPriceResult.isSuccess) {
      setPrice(subPriceResult.data.subscriptionPrice.price[0].price);
    }
  }, [subPriceResult]);

  useEffect(() => {
    if (isSuccess) {
      redirect(data.sessionId);
      console.log("Redirecting to stripe");
    }
  }, [isSuccess, data, redirect]);

  const handleCheckout = async () => {
    console.log("Hi", subPrice);
    console.log("price", price);
    console.log("uuid", uuid);
    console.log("type", type);
    console.log("type", type);
    await checkout({
      subscription_id: uuid,
      price_id: subPrice[0].uuid,
      check,
    });
  };
  return (
    <>
        <div className="box">
          <h3>{subscription_name}</h3>
          <p> {description}</p>
          <div role="group" className="btn-group mt-2 mb-3">
          <button type="button" onClick={() => setType("monthly")} className={type === 'monthly' ? 'btn btn-buy' : 'btn btn-buy-light'}  >Monthly</button>
          <button type="button" onClick={() => setType("quarterly")} className={type === 'quarterly' ? 'btn btn-buy' : 'btn btn-buy-light'}>Quarterly</button>
          <button type="button" onClick={() => setType("annually")} className={type === 'annually' ? 'btn btn-buy' : 'btn btn-buy-light'}>Annually</button></div>
        <h4><sup>Get at ${price}</sup><span></span></h4> 
        <p><svg width={"15px"} aria-hidden="true" focusable="false" data-prefix="fas" data-icon="table" className="svg-inline--fa fa-table fa-w-16 " role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M464 32H48C21.49 32 0 53.49 0 80v352c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V80c0-26.51-21.49-48-48-48zM224 416H64v-96h160v96zm0-160H64v-96h160v96zm224 160H288v-96h160v96zm0-160H288v-96h160v96z"></path></svg> {exam} Exams</p>
        
              <div className="post__content" dangerouslySetInnerHTML={{ __html: head_description }}></div>              
        
              <div className="btn-wrap">
              <button onClick={() => handleCheckout()} className="btn-buy">Buy Now</button>
              </div>
        </div>  
    </>
    
  );
};


export default Pricing;