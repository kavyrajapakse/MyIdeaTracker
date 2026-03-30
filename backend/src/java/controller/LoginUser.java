package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.HibernateUtil;
import hibernate.User;
import java.io.IOException;
import javax.servlet.ServletException;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import model.Util;

@WebServlet(name = "LoginUser", urlPatterns = {"/LoginUser"})
@MultipartConfig
public class LoginUser extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        String email = request.getParameter("email");
        String password = request.getParameter("password");

        
        if (email == null || email.isEmpty()) {
            responseObject.addProperty("message", "Email is required!");
            sendResponse(response, responseObject);
            return;
        }

        if (!Util.isEmailValid(email)) {
            responseObject.addProperty("message", "Enter a valid email address!");
            sendResponse(response, responseObject);
            return;
        }

        if (password == null || password.isEmpty()) {
            responseObject.addProperty("message", "Password is required!");
            sendResponse(response, responseObject);
            return;
        }

        Session s = HibernateUtil.getSessionFactory().openSession();

        try {
            User user = (User) s.createCriteria(User.class)
                    .add(Restrictions.eq("email", email))
                    .uniqueResult();
            

            if (user == null) {
                responseObject.addProperty("message", "No account found with this email!");
            } else if (!user.getPassword().equals(password)) {
                responseObject.addProperty("message", "Incorrect password!");
            } else {
                responseObject.addProperty("status", true);
                responseObject.addProperty("message", "Login successful!");
                responseObject.addProperty("email", email);
                String fname = user.getFname();
                responseObject.addProperty("fname", fname);
            }

        } catch (Exception e) {
            responseObject.addProperty("message", "Error: " + e.getMessage());
        } finally {
            s.close();
        }

        sendResponse(response, responseObject);
    }

    private void sendResponse(HttpServletResponse response, JsonObject responseObject) throws IOException {
        Gson gson = new Gson();
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
    }
}