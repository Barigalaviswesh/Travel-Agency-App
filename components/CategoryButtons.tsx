import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  View as RNView,
  findNodeHandle,
  UIManager,
} from 'react-native';
import React, { useRef, useState } from 'react';
import Colors from '@/constants/Colors';
import destinationCategories from '@/data/categories';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type Props ={
    onCagtegoryChanged:(category:string) => void;
}
const CategoryButtons = ({onCagtegoryChanged}: Props) => {
  const scrollRef = useRef<ScrollView>(null);
  const itemRefs = useRef<(RNView | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleSelectCategory = (index: number) => {
    setActiveIndex(index);

    const node = itemRefs.current[index];
    const nodeHandle = findNodeHandle(node);
    if (nodeHandle) {
      UIManager.measure(
        nodeHandle,
        (x, y, width, height, pageX) => {
          scrollRef.current?.scrollTo({ x: x, y: 0, animated: true });
        }
      );
    }

    onCagtegoryChanged(destinationCategories[index].title);
  };

  return (
    <View>
      <Text style={styles.title}>Categories</Text>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          gap: 20,
          paddingVertical: 10,
          marginBottom: 10,
        }}
      >
        {destinationCategories.map((item, index) => (
          <View
            key={index}
            ref={(el: RNView | null) => {
              itemRefs.current[index] = el;
            }}
          >
            <TouchableOpacity
              onPress={() => handleSelectCategory(index)}
              style={
                activeIndex === index
                  ? styles.CategoryBtnActive
                  : styles.CategoryBtn
              }
            >
              <MaterialCommunityIcons
                name={item.iconName as any}
                size={20}
                color={
                  activeIndex === index ? Colors.white : Colors.black
                }
              />
              <Text
                style={
                  activeIndex === index
                    ? styles.CategoryBtnTxtActive
                    : styles.CategoryBtntxt
                }
              >
                {item.title}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default CategoryButtons;

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.black,
  },
  CategoryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    shadowColor: '#333333',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  CategoryBtnActive: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryColor,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    shadowColor: '#333333',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  CategoryBtntxt: {
    marginLeft: 5,
    color: Colors.black,
  },
  CategoryBtnTxtActive: {
    marginLeft: 5,
    color: Colors.white,
  },
});
