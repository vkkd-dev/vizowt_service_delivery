import React, {useState, useMemo} from 'react';
import {View, Image, Text, TouchableOpacity, StatusBar} from 'react-native';
import {useRoute} from '@react-navigation/native';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import {MyColors} from '../assets/MyColors';
import {ScaledSheet} from 'react-native-size-matters';
import BottomSheet from '@gorhom/bottom-sheet';
import openMaps from 'react-native-open-maps';

const DeliveryProcess = ({navigation}) => {
  const route = useRoute();
  const customer = route.params?.customer;
  const [location, setLocation] = useState(null);
  const [selected, setSelected] = useState(0);
  const snapPoints = useMemo(() => ['25%', '45%'], []);

  const Pickup = () => {
    setSelected(0);
  };

  const Drop = () => {
    setSelected(1);
  };

  const Delivered = () => {
    setSelected(2);
  };

  const handleOpenMap = () => {
    openMaps({
      travelType: 'drive',
      start: `${location ? location.latitude : 26.180634578882618},${
        location ? location.longitude : 91.77421335416759
      }`,
      end: `${customer.latitude}, ${customer.longitude}`,
      navigate_mode: 'navigate',
    });
  };

  return (
    <View>
      <StatusBar
        barStyle={'dark-content'}
        backgroundColor={MyColors.lightGray2}
      />
      <View style={styles.nav}>
        <Entypo
          name={'chevron-small-left'}
          size={36}
          color="white"
          onPress={() => navigation.goBack()}
        />
        <View style={styles.logoContainer}>
          <Image style={styles.logo} source={require('../assets/logo.png')} />
        </View>
      </View>
      <View style={styles.tabContainer}>
        {selected === 0 ? (
          <TouchableOpacity style={styles.btn} onPress={Pickup}>
            <Text style={styles.btnText}>Visit Customer</Text>
          </TouchableOpacity>
        ) : selected === 1 ? (
          <TouchableOpacity style={styles.btn} onPress={Drop}>
            <Text style={styles.btnText}>Initiate Service</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.btn} onPress={Drop}>
            <Text style={styles.btnText}>Service Completed</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.tabContent} onPress={handleOpenMap}>
          <Entypo name="location-pin" size={20} color="white" />
          <Text style={styles.tabText}>{customer.destination}</Text>
          <Ionicons name="navigate-circle" size={30} color="white" />
        </TouchableOpacity>
      </View>

      <MapView
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: customer.latitude,
          longitude: customer.longitude,
          latitudeDelta: 0.015,
          longitudeDelta: 0.0121,
        }}>
        <Marker
          coordinate={{
            latitude: 26.180634578882618,
            longitude: 91.77421335416759,
          }}>
          <Image
            source={require('../assets/images/user.png')}
            style={styles.pin}
          />
        </Marker>
        <Marker
          coordinate={{
            latitude: customer.latitude,
            longitude: customer.longitude,
          }}>
          <Image
            source={require('../assets/images/location-pin.png')}
            style={styles.pin}
          />
        </Marker>
      </MapView>

      <BottomSheet
        snapPoints={snapPoints}
        index={0}
        backgroundStyle={{backgroundColor: MyColors.primary}}>
        <View style={styles.headerContainer}>
          <Text style={styles.header}>Service Details</Text>
        </View>
        <View style={styles.details}>
          <View style={styles.orderDetails}>
            <Text style={styles.packageText}>Service ID: #{customer.id}</Text>
            <Text style={styles.packageText}>Phone: +91 {customer.phone}</Text>
            <Text style={styles.packageText}>Amount: ₹ {customer.amount}</Text>
          </View>
          <Entypo name="phone" size={30} color="white" style={styles.callBtn} />
        </View>
        {selected === 0 ? (
          <TouchableOpacity onPress={Drop} style={styles.buttonContainer}>
            <Text style={styles.buttonText}>Reached</Text>
          </TouchableOpacity>
        ) : selected === 1 ? (
          <TouchableOpacity onPress={Delivered} style={styles.buttonContainer}>
            <Text style={styles.buttonText}>Start Service</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => navigation.navigate('PackageDelivered')}
            style={styles.buttonContainer}>
            <Text style={styles.buttonText}>Done</Text>
          </TouchableOpacity>
        )}
      </BottomSheet>
    </View>
  );
};

export default DeliveryProcess;

const styles = ScaledSheet.create({
  nav: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 20,
    backgroundColor: MyColors.primary,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginBottom: 0.5,
  },
  logoContainer: {
    flex: 1,
    alignItems: 'center',
  },
  logo: {
    width: 100,
    height: 50,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  detailsContainer: {
    marginTop: 'auto',
    marginHorizontal: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: MyColors.primary,
  },
  tabContainer: {
    marginHorizontal: 10,
    padding: 20,
    backgroundColor: MyColors.primary,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  btn: {
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: 'white',
  },
  btnText: {
    color: 'white',
    fontSize: '11@s',
    fontWeight: '600',
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 10,
  },
  tabText: {
    color: 'white',
    fontSize: '12@s',
    fontWeight: '600',
    marginLeft: 5,
    marginRight: 10,
  },
  headerContainer: {
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: 'gray',
    paddingBottom: 12,
  },
  header: {
    color: 'white',
    fontSize: '13@s',
    fontWeight: '600',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 30,
  },
  packageText: {
    color: 'white',
    fontSize: '12@s',
    marginBottom: 15,
  },
  callBtn: {
    backgroundColor: 'orangered',
    borderRadius: 50,
    marginBottom: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  buttonContainer: {
    alignItems: 'center',
    backgroundColor: 'green',
    borderRadius: 7,
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignSelf: 'center',
  },
  bottomContent: {
    justifyContent: 'flex-end',
  },
  buttonText: {
    color: 'white',
    fontSize: '12@s',
    fontWeight: '600',
  },
  pin: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
});
