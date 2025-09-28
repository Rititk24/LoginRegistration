using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using System.Data;
using System.Data.SqlClient;
using System.Configuration;
using backend.Models;


namespace backend.Controllers
{
    [RoutePrefix("api/Test")]
    public class TestController : ApiController
    {
        SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["myconnection"].ConnectionString);
        SqlCommand cmd = null;
        SqlDataAdapter sda = null;

        [HttpPost]
        [Route("Registration")]
        public string Registration(Student student)
        {

            string msg = string.Empty;
            try
            {
                cmd = new SqlCommand("std_registration", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@stdName", student.StdName);
                cmd.Parameters.AddWithValue("@stdPhone", student.StdPhone);
                cmd.Parameters.AddWithValue("@stdAddress", student.StdAddress);
                cmd.Parameters.AddWithValue("@stdISActive", student.StdIsActive);

                con.Open();
                int i = cmd.ExecuteNonQuery();
                con.Close();
                if (i > 0)
                {
                    msg = "Registration SuccessFull";

                }
                else
                {
                    msg = "Something went wrong";
                }
            }
            catch(Exception ex)
            {
                msg = ex.Message;
            }
           
            return msg;
        }
        [HttpPost]
        [Route("Login")]
        public string Login(Student student)
        {

            string msg = string.Empty;
            try
            {
                sda = new SqlDataAdapter("std_Login", con);
                sda.SelectCommand.CommandType = CommandType.StoredProcedure;
                sda.SelectCommand.Parameters.AddWithValue("@stdName", student.StdName);
                sda.SelectCommand.Parameters.AddWithValue("@stdPhone", student.StdPhone);

                DataTable dt = new DataTable();
                sda.Fill(dt);
                if(dt.Rows.Count>0)
                {
                    msg = "Login SuccessFull";
                }
                else
                {
                    msg = "Something went wrong";
                }
            }
            catch (Exception ex)
            {
                msg = ex.Message;
            }

            return msg; 
        }
    }
}
