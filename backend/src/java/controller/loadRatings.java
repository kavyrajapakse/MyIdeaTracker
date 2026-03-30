/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.HibernateUtil;
import hibernate.Ratings;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Criteria;
import org.hibernate.Session;

/**
 *
 * @author Kavithma
 */
@WebServlet(name = "loadRatings", urlPatterns = {"/loadRatings"})
public class loadRatings extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        
        Session s = HibernateUtil.getSessionFactory().openSession();
        Criteria c = s.createCriteria(Ratings.class);
        List<Ratings> ratingList = c.list();
        
        Gson gson = new Gson();
        response.setContentType("application/json");
//        responseObject.add("ratingList", gson.toJsonTree(ratingList));
//        String toJson = gson.toJson(responseObject);
        
        response.getWriter().print(gson.toJsonTree(ratingList));
    }

    

}
