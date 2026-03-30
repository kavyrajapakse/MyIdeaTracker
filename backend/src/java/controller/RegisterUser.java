package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.HibernateUtil;
import hibernate.User;
import java.io.IOException;
import java.util.Date;
import javax.servlet.ServletException;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import model.Util;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "RegisterUser", urlPatterns = {"/RegisterUser"})
@MultipartConfig
public class RegisterUser extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        String firstName = request.getParameter("firstName");
        String lastName = request.getParameter("lastName");
        String email = request.getParameter("email");
        String password = request.getParameter("password");

        
        if (firstName == null || firstName.isEmpty()) {
            responseObject.addProperty("message", "First name is required!");
            sendResponse(response, responseObject);
            return;
        }
        if (lastName == null || lastName.isEmpty()) {
            responseObject.addProperty("message", "Last name is required!");
            sendResponse(response, responseObject);
            return;
        }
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
        if (!Util.isPasswordValid(password)) {
            responseObject.addProperty("message", "Password must be at least 6 characters long, contain at least one uppercase letter and one digit");
            sendResponse(response, responseObject);
            return;
        }

        Session s = HibernateUtil.getSessionFactory().openSession();

        try {
            
            User existingUser = (User) s.createCriteria(User.class)
                    .add(Restrictions.eq("email", email))
                    .uniqueResult();

            if (existingUser != null) {
                responseObject.addProperty("message", "Email already registered!");
                sendResponse(response, responseObject);
                return;
            }

            // Save new user
            s.beginTransaction();
            s.save(new User(firstName, lastName, email, password, new Date()));
            s.getTransaction().commit();

            responseObject.addProperty("status", true);
            responseObject.addProperty("message", "Account registered successfully!");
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
