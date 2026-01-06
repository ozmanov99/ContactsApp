package fr.contactsapp.security;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import javax.crypto.spec.SecretKeySpec;
import java.io.IOException;
import java.net.URISyntaxException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@Configuration
@EnableWebSecurity
public class SecurityConfig {


//    @Bean
//    public InMemoryUserDetailsManager inMemoryUserDetailsManager(){
//        PasswordEncoder passwordEncoder = passwordEncoder();
//        return new InMemoryUserDetailsManager(
//                org.springframework.security.core.userdetails.User.withUsername("antho").password(passwordEncoder.encode("12345")).authorities("USER").build(),
//                org.springframework.security.core.userdetails.User.withUsername("nath").password(passwordEncoder.encode("12345")).authorities("USER").build(),
//                org.springframework.security.core.userdetails.User.withUsername("alik").password(passwordEncoder.encode("12345")).authorities("USER").build(),
//                org.springframework.security.core.userdetails.User.withUsername("rémi").password(passwordEncoder.encode("12345")).authorities("USER").build() );
//    }


    @Bean
    public PasswordEncoder passwordEncoder(){ return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity) throws Exception{
        return httpSecurity
                .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .csrf(csrf -> csrf.disable())
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .authorizeHttpRequests(ahr -> ahr.requestMatchers(HttpMethod.POST,"/**").permitAll())
                .authorizeHttpRequests(ahr -> ahr.requestMatchers(HttpMethod.GET, "/**").permitAll())
                .authorizeHttpRequests(ahr -> ahr.requestMatchers(HttpMethod.PUT, "/**").permitAll())
                .authorizeHttpRequests(ahr -> ahr.requestMatchers(HttpMethod.DELETE, "/**").permitAll())
                .authorizeHttpRequests(ahr -> ahr.anyRequest().authenticated())

                //Pour le test
//                .authorizeHttpRequests(ahr -> ahr.requestMatchers("/login").permitAll())
//                .authorizeHttpRequests(ahr -> ahr.requestMatchers("/infos").authenticated())
                .oauth2ResourceServer(ors -> ors.jwt(Customizer.withDefaults()))
                .build();
    }

    //Configuration CORS pour permettre l'accès du front au back
    @Bean
    public CorsConfigurationSource corsConfigurationSource(){
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(List.of("http://localhost:4200"));
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE"));
        configuration.setAllowedHeaders(List.of("Authorization", "Content-Type"));
        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return  source;

    }

    @Bean
    JwtEncoder jwtEncoder() throws IOException, URISyntaxException{
        Path path = Paths.get(getClass().getClassLoader().getResource("jwt-secret.txt").toURI());
        String secretKey = Files.readString(path);
        return new NimbusJwtEncoder(new ImmutableSecret<>(secretKey.getBytes()));
    }

    @Bean
    JwtDecoder jwtDecoder() throws IOException, URISyntaxException{
        Path path = Paths.get(getClass().getClassLoader().getResource("jwt-secret.txt").toURI());
        String secretKey = Files.readString(path);
        SecretKeySpec secretKeySpec = new SecretKeySpec(secretKey.getBytes(), "HmacSHA512");
        return NimbusJwtDecoder.withSecretKey(secretKeySpec).macAlgorithm(MacAlgorithm.HS512).build();
    }

    @Bean
    public AuthenticationManager authenticationManager (@Qualifier("authService")UserDetailsService userDetailsService){
        var daoAuthenticationProvider = new DaoAuthenticationProvider();
        daoAuthenticationProvider.setPasswordEncoder(passwordEncoder());
        daoAuthenticationProvider.setUserDetailsService(userDetailsService);
        return new ProviderManager(daoAuthenticationProvider);
    }
}

