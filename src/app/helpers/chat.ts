import { Component, Messages } from "../services/admin/chat";

export const generateMessage = (data: Messages) => {
  const json = JSON.parse(
    data.isBusinessMessage ? data.businessResponseBody : data.userResponseBody
  );

  const imageStyle = 'width="300" style="object-fit: contain;"';
  const waterMark = `\n<small style="color:gray;">Social Sparsh</small>`;
  if (data.messageType === "interactive") {
    if (json.interactive) {
      return `<div class="row">
                  <div class="col">${json.interactive.body.text}</div>
                </div>`;
    } else {
      return `<div class="row">
                  <div class="col">${data.message}</div>
                </div>`;
    }
  } else if (data.messageType === "image") {
    const caption = json?.document?.caption || "IMAGE";
    const image = json?.document?.link;
    return `<div class="row">
                <img src='${image || ""}' ${imageStyle} />
                <div class="col">${caption}</div>
              </div>`;
  } else if (data.messageType === "template") {
    const template = json.template;

    switch (template.name) {
      case "web_subscribe":
        return `*New Visitor Subscribed - Website*
                  You have received a new subscription from Website.
                  
                  *Email :* ${template.components[0].parameters[0].text} ${waterMark}`;
      case "web_contactus":
        return `*New Inquiry Received - Website*
                  You have received a new inquiry from Website.
                  
                  *Name  :* ${template.components[0].parameters[0].text}
                  *Email :* ${template.components[0].parameters[1].text}
                  *Phone :* ${template.components[0].parameters[2].text} ${waterMark}`;
      case "client_register":
        return `<div class="row">
        <strong>Welcome to Social Sparsh</strong>
        <p class='mb-0'>  
        You have successfully registered your account at Social Sparsh. Enter <strong>${template.components[0].parameters[0].text}</strong> to complete the verification process.
               Refer <a href='${template.components[0].parameters[1].text}' >${template.components[0].parameters[1].text}</a> to get more details about on-boarding process.
        </p>
      </div>`;
      case "user_login_otp":
        return `<div class="row">
        <p class='mb-0'>  
        <strong>${template.components[0].parameters[0].text}</strong> is your verification code. For your security, do not share this code.
        </p>
      </div>`;
      case "bot_lead":
        return `*Bot Lead Received*
                  New visitor has started a conversation with your ${template.components[0].parameters[0].text} bot.
                  
                  ${template.components[0].parameters[1].text}
                  ${template.components[0].parameters[2].text} ${waterMark}`;

      case "post_created":
        const headerImage = template.components.find(
          (item: Component) => item.type === "header"
        ).parameters[0].image.link;
        const bodyText = template.components.find(
          (item: Component) => item.type === "body"
        ).parameters[0].text;

        return `<div class="row">
                    <img src='${headerImage}' ${imageStyle} />
                    <div class="col">*${bodyText}*

                      Your post has been published successfully.
                    </div>
                  </div> ${waterMark}`;

      case "post_not_created":
        const headerPostImage = template.components.find(
          (item: Component) => item.type === "header"
        ).parameters[0].image.link;
        const bodyPostText = template.components.find(
          (item: Component) => item.type === "body"
        ).parameters[1].text;

        return `<div class="row">
                                <img src='${headerPostImage}' ${imageStyle} />
                                <div class="col">
                                *SocialSparsh Techmark Pvt Ltd*.
                               
                                Posting Failed in *${bodyPostText}*.

                            Kindly reconnect your social accounts and repost.    
                </div>
        </div> ${waterMark}`;
      case "user_renewal_reminder":
      case "user_plan_renewal" :
        const plans = template.components.find(
          (item: Component) => item.type === "body"
        ).parameters[0].text;
        const sentence = template.components.find(
          (item: Component) => item.type === "body"
        ).parameters[1].text;
        const expireDate = template.components.find(
          (item: Component) => item.type === "body"
        ).parameters[2].text;
        const companyName = template.components.find(
          (item: Component) => item.type === "body"
        )?.parameters[3]?.text;
        const cost = template.components.find(
          (item: Component) => item.type === "body"
        )?.parameters[4]?.text;
        const paymentLink = template.components.find(
          (item: Component) => item.type === "button"
        )?.parameters[0]?.text;

        const InfoDetails = template.components.find((item: Component) => item.type === "body")?.parameters.filter((item: Component) => item.type === "info") || [];

        return `<div class="row">
         *Plan Expiration Alert*
                  <div class="col">
                  ${(InfoDetails.length) ? `Kind Attention : *${companyName ? companyName : ""}*

                    Your Social Sparsh Plan *${plans}* ${sentence} on *${expireDate}*.

                    The renewal cost is *₹ ${cost ? cost : ""}*. To avoid service disruption, please ensure the plan is renewed on the time.

                    In case of any query, kindly contact us on +91-8866966980.
                        
                    ${paymentLink ? `Payment Link : *${window.location.origin}/payment/paynow${paymentLink}*` : ""}

                    ${InfoDetails[0]?.text ? `Last access on *${new Date(InfoDetails[0]?.text).toLocaleString()}*` : "*Not Accessed Yet*"}
                   ${`Link Access Count: *${InfoDetails[1]?.text}*`}` : `Kind Attention : *${companyName ? companyName : ""}*,

                    Your Social Sparsh Plan *${plans}* ${sentence} on *${expireDate}*.
                    
                    The renewal cost is *₹ ${cost ? cost : ""}*. To avoid service disruption, please ensure the plan is renewed on the time.
                    
                    In case of any query, kindly contact us on +91-8866966980.`
                  }
              </div>
              ${(paymentLink && InfoDetails.length) ? `<div class="">
                  <button class="btn btn-primary btn-sm renew-now-btn" data-paymentlink="${paymentLink}" ${InfoDetails[2]?.text ? "disabled" : ""}>Renew</button>
              </div>` : ""}
            </div> ${waterMark}`;

      case "post_reminder":
        return `*Upcoming Festival / Day*
                  You have not scheduled post for *${template.components[0].parameters[0].text}* *(${template.components[0].parameters[1].text})* ${waterMark}`;
      case "campaign_visitor":
        return `*Dear User,*
                  Your personalized image is generated using *${template.components[0].parameters[0].text}* Thank you for supporting  *${template.components[0].parameters[1].text}* ${waterMark}`;
       
      case "user_payment_invoice":
        return `*${template.components[0].parameters[0].text}*
                  We have successfully received your payment of *${template.components[0].parameters[1].text}* for Social Sparsh Plan *${template.components[0].parameters[2].text}* on *${template.components[0].parameters[3].text}* ${waterMark}`;
      default:
        return `Unknown Template : ${template.name} ${waterMark}`;
    }
  } else {
    return data.message || "";
  }
};
