import React from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native' // <-- เพิ่ม Image

// import โลโก้เข้ามาใช้งาน
import logo from '@/assets/images/logo.webp' // <-- ระบุ path ให้ถูกต้อง

const explore = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        {/* ใส่โลโก้ตรงนี้ */}
        <Image 
          source={logo} 
          style={styles.logo} 
          resizeMode="contain" // รักษาสัดส่วนของโลโก้
        />
        <Text style={styles.title}>Fresh Fruits</Text> {/* <-- เอา 🍓 ออกไป */}
        <Text style={styles.subtitle}>ผลไม้สดใหม่ แนะนำวันนี้</Text>
      </View>

      <View style={styles.menuContainer}>
        {/* Apple */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🍎</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>แอปเปิ้ล</Text>
            <Text style={styles.itemDescription}>หวานกรอบ สดใหม่ ส่งตรงจากสวน</Text>
            <Text style={styles.itemPrice}>฿35</Text>
          </View>
        </TouchableOpacity>

        {/* Strawberry */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🍓</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สตรอว์เบอร์รี</Text>
            <Text style={styles.itemDescription}>ลูกใหญ่ รสเปรี้ยวอมหวาน หอมอร่อย</Text>
            <Text style={styles.itemPrice}>฿120</Text>
          </View>
        </TouchableOpacity>

        {/* Banana */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🍌</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>กล้วยหอม</Text>
            <Text style={styles.itemDescription}>หอมหวาน ทานง่าย มีประโยชน์</Text>
            <Text style={styles.itemPrice}>฿50</Text>
          </View>
        </TouchableOpacity>

        {/* Orange */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🍊</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>ส้มสายน้ำผึ้ง</Text>
            <Text style={styles.itemDescription}>รสชาติกลมกล่อม หวานฉ่ำ ชื่นใจ</Text>
            <Text style={styles.itemPrice}>฿60</Text>
          </View>
        </TouchableOpacity>

        {/* Grapes */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🍇</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>องุ่นไร้เมล็ด</Text>
            <Text style={styles.itemDescription}>หวานกรอบ ทานเพลิน ไม่ต้องคายเมล็ด</Text>
            <Text style={styles.itemPrice}>฿99</Text>
          </View>
        </TouchableOpacity>

        {/* Watermelon */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🍉</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>แตงโม</Text>
            <Text style={styles.itemDescription}>เนื้อแดงฉ่ำ หวานเย็น ดับกระหาย</Text>
            <Text style={styles.itemPrice}>฿40</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

export default explore

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50', // สีเขียวสดใส
    padding: 20, // ลด padding ลงเล็กน้อย
    paddingTop: 50, // ปรับให้โลโก้ไม่ชิดขอบจอด้านบนเกินไป
    alignItems: 'center', // จัดองค์ประกอบทั้งหมดใน Header ให้อยู่ตรงกลางแนวนอน
  },
  logo: {
    width: 120, // กำหนดความกว้างของโลโก้
    height: 120, // กำหนดความสูงของโลโก้ (ปรับให้เข้ากับสัดส่วนโลโก้ของคุณ)
    marginBottom: 10, // เว้นระยะห่างด้านล่างโลโก้
    borderRadius: 60, // ทำให้โลโก้เป็นวงกลม (ถ้าโลโก้ของคุณเป็นสี่เหลี่ยมจัตุรัส)
    // เพิ่มเงาให้โลโก้ดูมีมิติมากขึ้น
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  title: {
    fontSize: 28, // ลดขนาด title ลงเล็กน้อยให้เข้ากับโลโก้
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#e8f5e9',
  },
  menuContainer: {
    padding: 15,
  },
  menuCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: '#e8f5e9',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  icon: {
    fontSize: 40,
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  itemDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#388E3C',
  },
})