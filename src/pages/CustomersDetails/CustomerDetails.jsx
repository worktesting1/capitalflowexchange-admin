import React, { useEffect, useState } from "react";
import "./CustomerDetails.css";
import { Button, CreateFoodHeader, TableBody } from "../../components";
import { RxCaretLeft, RxCaretRight } from "react-icons/rx";
import { useNavigate, useParams } from "react-router-dom";
import { useGlobalContext } from "../../context/context";
import { ColorRing } from "react-loader-spinner";

const CustomerDetails = ({ toggleDepositStatus, toggleWithdrawalStatus }) => {
  const [details, setDetails] = useState("");
  let userDeposits;
  let userWithdrawals;
  const adminToken = JSON.parse(sessionStorage.getItem("adminToken"));

  const formatter = new Intl.NumberFormat("en-US");
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    allDeposits,
    getUserDetails,
    userDetails,
    userLoading,
    userDLoading,
    getAllDeposits,
    widthDrawals,
    getAllWithdrawals,
    getAllFundingRequest,
    fundingRequests,
    userKyc,
    getUserKYC,
    getAllAssetFundingRequest,
    assetfundingRequests,
    getUserPortfolio,
    userPortfolio,
  } = useGlobalContext();
  const profit = JSON.parse(localStorage.getItem("profit"));
  const total = localStorage.getItem("totalBalance");
  const {
    firstName,
    lastName,
    country,
    city,
    phone,
    email,
    address,
    gender,
    maritalstatus,
    status,
    userpass,earnMonthly
  } = userDetails;

  const symbol = "$";

  // Update Deposit to failed status

  userDeposits = allDeposits.filter((deposit) => deposit.userId === id);
  userWithdrawals = widthDrawals.filter((transfer) => transfer.userId === id);

  const getPendingDepositsAmount = () => {
    return userDeposits
      .filter((deposit) => deposit.status === "pending")
      .reduce((accumulator, { amount }) => accumulator + amount / 1, 0);
  };
  const getFailedDepositsAmount = () => {
    return userDeposits
      .filter((deposit) => deposit.status === "false")
      .reduce((accumulator, { amount }) => accumulator + amount / 1, 0);
  };
  const getPendingWithdrawals = () => {
    return widthDrawals
      .filter((transfer) => transfer.status === "false")
      .reduce((accumulator, { amount }) => accumulator + amount / 1, 0);
  };
  const getSuccessfulDepositsAmount = () => {
    return userDeposits
      .filter((deposit) => deposit.status === "true")
      .reduce((accumulator, { amount }) => accumulator + amount / 1, 0);
  };
  const getSuccessWithdrawals = () => {
    return userWithdrawals
      .filter((transfer) => transfer.status === "true")
      .reduce((accumulator, { amount }) => accumulator + amount / 1, 0);
  };

  const toggleTable = (e) => {
    if (e.target.id === "1") {
      setDetails("customers_order_details");
    } else if (e.target.id === "2") {
      setDetails("customers_favorite_details");
    } else if (e.target.id === "3") {
      setDetails("kyc_details");
    } else if (e.target.id === "4") {
      setDetails("asset_details");
    }
  };

  useEffect(() => {
    setDetails("customers_order_details");
    getUserDetails(id);
    getAllDeposits(adminToken);
    getAllWithdrawals(adminToken);
    getAllFundingRequest(adminToken);
    getAllAssetFundingRequest(adminToken);
    getUserKYC(adminToken, id);
    getUserPortfolio(id, adminToken);
  }, [
    adminToken,
    getAllAssetFundingRequest,
    getAllDeposits,
    getAllFundingRequest,
    getAllWithdrawals,
    getUserDetails,
    getUserKYC,
    getUserPortfolio,
    id,
  ]);
  console.log();

  return (
    <section className="customer_details">
      <CreateFoodHeader
        title={"User Details"}
        btn={true}
        navigate={() => navigate(`/update-client/${id}`)}
        navigateBack={() => navigate("/users")}
      />
      <div className="application_statistics_container">
        <div>
          <div>
            <p className="dashboard_paragraph">Withdrawal Status</p>
            <h3 className="dashboard_header_text">
              {userLoading ? (
                <ColorRing
                  visible={true}
                  height="30"
                  width="30"
                  ariaLabel="blocks-loading"
                  wrapperStyle={{}}
                  wrapperClass="blocks-wrapper"
                  colors={["black", "black", "black", "black", "black"]}
                />
              ) : (
                `${status === "false" ? "Inactive" : "Active"}`
              )}
            </h3>
          </div>
        </div>
        <div>
          <div>
            <p className="dashboard_paragraph">Pending Withdrawal</p>
            <h3 className="dashboard_header_text">
              {userLoading ? (
                <ColorRing
                  visible={true}
                  height="30"
                  width="30"
                  ariaLabel="blocks-loading"
                  wrapperStyle={{}}
                  wrapperClass="blocks-wrapper"
                  colors={["black", "black", "black", "black", "black"]}
                />
              ) : (
                ` ${symbol} ${getPendingWithdrawals()}`
              )}
            </h3>
          </div>
        </div>
        <div>
          <div>
            <p className="dashboard_paragraph">Profit</p>
            <h3 className="dashboard_header_text">
              {userLoading ? (
                <ColorRing
                  visible={true}
                  height="30"
                  width="30"
                  ariaLabel="blocks-loading"
                  wrapperStyle={{}}
                  wrapperClass="blocks-wrapper"
                  colors={["black", "black", "black", "black", "black"]}
                />
              ) : (
                ` ${symbol}
               ${formatter.format(profit)}`
              )}
            </h3>
          </div>
        </div>
        <div>
          <div>
            <p className="dashboard_paragraph">Total Balance</p>
            <h3 className="dashboard_header_text">
              {userLoading ? (
                <ColorRing
                  visible={true}
                  height="30"
                  width="30"
                  ariaLabel="blocks-loading"
                  wrapperStyle={{}}
                  wrapperClass="blocks-wrapper"
                  colors={["black", "black", "black", "black", "black"]}
                />
              ) : (
                ` ${symbol}
              ${formatter.format(total)}`
              )}
            </h3>
          </div>
        </div>
      </div>
      <div className="application_statistics_container">
        <div>
          <div>
            <p className="dashboard_paragraph">Pending Deposits</p>
            <h3 className="dashboard_header_text">
              {userLoading ? (
                <ColorRing
                  visible={true}
                  height="30"
                  width="30"
                  ariaLabel="blocks-loading"
                  wrapperStyle={{}}
                  wrapperClass="blocks-wrapper"
                  colors={["black", "black", "black", "black", "black"]}
                />
              ) : (
                ` ${symbol}
                ${formatter.format(getPendingDepositsAmount())}`
              )}
            </h3>
          </div>
        </div>
        <div>
          <div>
            <p className="dashboard_paragraph">Failed Deposits</p>
            <h3 className="dashboard_header_text">
              {userLoading ? (
                <ColorRing
                  visible={true}
                  height="30"
                  width="30"
                  ariaLabel="blocks-loading"
                  wrapperStyle={{}}
                  wrapperClass="blocks-wrapper"
                  colors={["black", "black", "black", "black", "black"]}
                />
              ) : (
                ` ${symbol}
                ${formatter.format(getFailedDepositsAmount())}`
              )}
            </h3>
          </div>
        </div>
        <div>
          <div>
            <p className="dashboard_paragraph">Successful Withdrawals</p>
            <h3 className="dashboard_header_text">
              {userLoading ? (
                <ColorRing
                  visible={true}
                  height="30"
                  width="30"
                  ariaLabel="blocks-loading"
                  wrapperStyle={{}}
                  wrapperClass="blocks-wrapper"
                  colors={["black", "black", "black", "black", "black"]}
                />
              ) : (
                ` ${symbol}
                ${formatter.format(getSuccessWithdrawals())}`
              )}
            </h3>
          </div>
        </div>
        <div>
          <div>
            <p className="dashboard_paragraph">Completed Deposits</p>
            <h3 className="dashboard_header_text">
              {userLoading ? (
                <ColorRing
                  visible={true}
                  height="30"
                  width="30"
                  ariaLabel="blocks-loading"
                  wrapperStyle={{}}
                  wrapperClass="blocks-wrapper"
                  colors={["black", "black", "black", "black", "black"]}
                />
              ) : (
                `${symbol}
              ${formatter.format(getSuccessfulDepositsAmount())}`
              )}
            </h3>
          </div>
        </div>
      </div>
      <form className="add_food_item_form">
        <div className="add_food_item_form_item_three">
          <p className="add_food_item_form_labels">Email</p>
          <input
            type="text"
            className="food_item_inputs"
            defaultValue={email}
          />
        </div>
        <div className="add_food_item_form_item_four">
          <p className="add_food_item_form_labels">Last Name</p>
          <input
            type="text"
            className="food_item_inputs"
            defaultValue={lastName}
          />
        </div>
        <div className="add_food_item_form_item_five">
          <p className="add_food_item_form_labels">First Name</p>
          <input
            type="text"
            className="food_item_inputs"
            defaultValue={firstName}
          />
        </div>
        <div className="add_food_item_form_item_six">
          <p className="add_food_item_form_labels">City</p>
          <input type="text" className="food_item_inputs" defaultValue={city} />
        </div>
        <div className="add_food_item_form_item_seven">
          <p className="add_food_item_form_labels">Phone Number</p>
          <input
            type="text"
            className="food_item_inputs"
            defaultValue={phone}
          />
        </div>
        <div className="add_food_item_form_item_eigth">
          <p className="add_food_item_form_labels">Earn monthly</p>
          <input defaultValue={earnMonthly} className="food_item_inputs" />
        </div>
        <div className="add_food_item_form_item_eigth">
          <p className="add_food_item_form_labels">Gender</p>
          <input defaultValue={gender} className="food_item_inputs" />
        </div>
        <div className="add_food_item_form_item_eigth">
          <p className="add_food_item_form_labels">Marital Status</p>
          <input defaultValue={maritalstatus} className="food_item_inputs" />
        </div>
        <div className="add_food_item_form_item_eigth">
          <p className="add_food_item_form_labels">Country</p>
          <input defaultValue={country?.name} className="food_item_inputs" />
        </div>
        <div className="add_food_item_form_item_nine">
          <p className="add_food_item_form_labels">Password</p>
          <input
            placeholder="Passwords"
            type="text"
            className="food_item_inputs"
            defaultValue={userpass}
          />
        </div>
      </form>
      <div className="customer_btn_flex">
        <Button
          id={1}
          border={"1px #E6E6E6 solid"}
          title={"Withdrawals"}
          height={35}
          width={115}
          borderRadius={30}
          color={
            details === "customers_order_details" ? "white" : "var(--color5)"
          }
          fontsize={14}
          background={
            details === "customers_order_details"
              ? "var(--secondary-color)"
              : "var(--color2)"
          }
          navigate={toggleTable}
        />
        <Button
          id={2}
          border={"1px #E6E6E6 solid"}
          title={"Deposits"}
          height={35}
          width={115}
          borderRadius={30}
          color={
            details === "customers_favorite_details" ? "white" : "var(--color5)"
          }
          fontsize={14}
          background={
            details === "customers_favorite_details"
              ? "var(--secondary-color)"
              : "var(--color2)"
          }
          navigate={toggleTable}
        />
        <Button
          id={3}
          border={"1px #E6E6E6 solid"}
          title={"KYC"}
          height={35}
          width={115}
          borderRadius={30}
          color={details === "kyc_details" ? "white" : "var(--color5)"}
          fontsize={14}
          background={
            details === "kyc_details"
              ? "var(--secondary-color)"
              : "var(--color2)"
          }
          navigate={toggleTable}
        />
        <Button
          id={4}
          border={"1px #E6E6E6 solid"}
          title={"Assets"}
          height={35}
          width={115}
          borderRadius={30}
          color={details === "asset_details" ? "white" : "var(--color5)"}
          fontsize={14}
          background={
            details === "asset_details"
              ? "var(--secondary-color)"
              : "var(--color2)"
          }
          navigate={toggleTable}
        />
      </div>
      <div className="food_item_table">
        <div className="food_item_table_header">
          <h4>
            {details === "customers_order_details"
              ? "All Withdrawals from client"
              : details === "customers_favorite_details"
              ? "All deposits from client"
              : details === "kyc_details"
              ? "KYC Details"
              : "All User Assets"}
          </h4>
          <div>
            <p className="paginators_numbers">1-10</p>
            <p className="paginators_length">of 20</p>
            <Button
              fontsize={20}
              color={"var(--color5)"}
              height={35}
              width={35}
              background={"#fff"}
              icon={<RxCaretLeft />}
              border={"1px solid var(--color2)"}
            />
            <Button
              fontsize={20}
              color={"#fff"}
              height={35}
              width={35}
              background={"var(--secondary-color)"}
              icon={<RxCaretRight />}
            />
          </div>
        </div>
        <TableBody
          symbol={symbol}
          toggleDepositStatus={toggleDepositStatus}
          toggleWithdrawalStatus={toggleWithdrawalStatus}
          order={
            details === "customers_favorite_details"
              ? "customers_favorite_details"
              : details === "customers_order_details"
              ? "customers_order_details"
              : details === "customers_transaction_details"
              ? "asset_details"
              : details === "asset_details"
              ? "asset_details"
              : "customers_transaction_details"
          }
          tableData={
            details === "customers_favorite_details"
              ? [...fundingRequests, ...assetfundingRequests]
              : details === "asset_details"
              ? userPortfolio.assets
              : details === "kyc_details"
              ? userKyc[0]
              : userWithdrawals
          }
          loading={userDLoading}
        />
      </div>
    </section>
  );
};

export default CustomerDetails;
