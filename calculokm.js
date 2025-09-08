import react,{usestate} from 'react';
import { StyleSheet,Text,View,textimput,touchableopacity,alert, TouchableOpacity} from 'react-native';

export default function App() {
    const [km, stkm] = usestate('');
    const [metros, setmetros] = usestate(null);

    const handlecovert = () => {
        if (km === '') {
            alert.alert('erro','por favor','digite um valor em quilometros.')
            return;
        }

        const valoremkm =parseFloat(km);
        if (isNaN(valoremkm)) {
            alert.alert('erro','por favor,digite um numero valido.');
            return;
        }

        const resultadoemmetros = valoremkm *1000;
        setmetros(resultadoemmetros);
    };

    return (
        <View style={StyleS.container}>
            <Text style={styles.title}>conversor de unidades</Text>
            <Text style={styles.subtitle}>quilometros para metros</Text>

            <View style={styles.inputcontainer}>
            <Textinput
                style={styles.input}
                placeholder="digite o valor em km"
                keyboardtype="numeric"
                value={km}
                onchangettext={text => setkm(text)}
            />
            </View>
            <TouchableOpacity style={styles.Button} onPress={handlecovert}>
                <text style={styles.Buttontext}>cconverter</text>
            </TouchableOpacity>

            {metros !== null && (
                <View style={styles.resultcontainer}>
                    <text style={styles.resulttext}>
                        {km} km equivalem a:
                    </text>
                    <text style={styles.resultvalue}>
                        {metros} metros
                    </text>
                </View>
    )}
 </View>


    )
}