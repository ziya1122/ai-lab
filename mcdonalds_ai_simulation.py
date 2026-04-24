import time
import random
import re

class McDonaldsAISimulation:
    def __init__(self):
        print("==================================================")
        print("🍟 Welcome to the McDonald's AI & Robotics Sim 🍔")
        print("==================================================\n")

    def run_dynamic_yield(self):
        print("--- 1. Personalized Customer Experience (Dynamic Yield AI) ---")
        print("Simulating digital menu board recommendations based on environmental factors...")
        time.sleep(1)

        weather = random.choice(["Hot", "Cold", "Rainy"])
        time_of_day = random.choice(["Morning (8:00 AM)", "Afternoon (2:00 PM)", "Late Night (1:00 AM)"])

        print(f"\n[Sensors Detect] Weather: {weather} | Time: {time_of_day}")
        print("[AI Processing...]")
        time.sleep(1.5)

        recommendation = ""
        if "Morning" in time_of_day:
            recommendation = "Premium Roast Coffee and Hash Browns"
        elif "Late Night" in time_of_day:
            recommendation = "20-piece Chicken McNuggets Sharebox"
        elif weather == "Hot":
            recommendation = "Oreo McFlurry and Iced Caramel Macchiato"
        elif weather == "Cold":
            recommendation = "Hot Chocolate and a Warm Apple Pie"
        else:
            recommendation = "Classic Big Mac Meal (Fastest to prepare right now)"

        print(f"✅ [Dynamic Menu Board Displays]: \"Based on current conditions, you might love: {recommendation}!\"\n")
        time.sleep(1)

    def run_voice_ai(self):
        print("--- 2. Automated Drive-Thru Ordering (Voice AI) ---")
        print("Simulating the IBM/McDonald's Automated Order Taker (AOT)...")
        time.sleep(1)
        
        print("\n[AI Voice]: \"Welcome to McDonald's. What can I get for you today?\"")
        print("(Hint: Try ordering a Big Mac, fries, or ice cream. Try adding something unusual like bacon to your ice cream!)")
        
        order_input = input("\nYou (Type your order): ").lower()

        print("\n[AI Processing Speech to Text...]")
        time.sleep(1.5)

        # Simple rule-based NLP simulation
        recognized_items = []
        if "mac" in order_input:
            recognized_items.append("Big Mac")
        if "fries" in order_input or "fry" in order_input:
            recognized_items.append("Medium Fries")
        if "ice cream" in order_input or "mcflurry" in order_input or "cone" in order_input:
            recognized_items.append("Vanilla Ice Cream")
        if "coke" in order_input or "drink" in order_input or "soda" in order_input:
            recognized_items.append("Coca-Cola")
        
        # Simulating the famous error: adding bacon to weird things
        if "bacon" in order_input:
            if "Vanilla Ice Cream" in recognized_items:
                print("❌ [AI Misinterpretation Error]: Contextual boundary failed.")
                recognized_items.remove("Vanilla Ice Cream")
                recognized_items.append("Vanilla Ice Cream topped with Crispy Bacon")
            else:
                recognized_items.append("Side of Bacon")

        if not recognized_items:
            print("[AI Voice]: \"I'm sorry, I didn't quite catch that. Let me get a human crew member to assist you.\"")
        else:
            print(f"[AI Voice]: \"Okay, I have {', '.join(recognized_items)}. Is that correct?\"")
            if "Vanilla Ice Cream topped with Crispy Bacon" in recognized_items:
                 print("\n[Simulation Note]: This demonstrates the real-world NLP challenge where the AI struggled with unusual modifiers, a factor in McDonald's ending the IBM AOT trial.")
        print()
        time.sleep(1)

    def run_predictive_maintenance(self):
        print("--- 3. Kitchen Automation (Predictive Maintenance IoT) ---")
        print("Simulating sensor data from the deep fryer...")
        time.sleep(1)

        base_temp = 350 # Ideal frying temp in Fahrenheit
        print(f"\n[IoT Sensor Connected] Monitoring Fryer #2 (Target Temp: {base_temp}°F)")
        
        for i in range(1, 6):
            # Simulate temperature reading
            current_temp = base_temp + random.randint(-5, 25)
            vibration_level = random.uniform(0.1, 0.9)
            
            status = "NORMAL"
            action = "None needed."

            # AI Logic predicting failure
            if current_temp > 370 or vibration_level > 0.8:
                status = "WARNING - ANOMALY DETECTED"
                action = "Scheduling preventative maintenance. Dispatching service bot."
            
            print(f"Reading {i}: Temp={current_temp}°F, Vibration={vibration_level:.2f}G => Status: {status}")
            if status != "NORMAL":
                print(f"  [AI Action]: {action}")
                break # Stop simulation after anomaly
            
            time.sleep(1)
        
        if status == "NORMAL":
            print("  [AI Action]: Equipment operating within optimal parameters.")
        
        print("\n[Simulation Note]: By predicting failures before they happen, McDonald's reduces downtime for critical equipment.")

if __name__ == "__main__":
    sim = McDonaldsAISimulation()
    sim.run_dynamic_yield()
    input("Press Enter to continue to Voice AI Simulation...")
    print("\n" + "="*50 + "\n")
    sim.run_voice_ai()
    input("Press Enter to continue to Predictive Maintenance Simulation...")
    print("\n" + "="*50 + "\n")
    sim.run_predictive_maintenance()
    
    print("\n==================================================")
    print("Simulation Complete. Thank you for running the AI Lab.")
    print("==================================================")
