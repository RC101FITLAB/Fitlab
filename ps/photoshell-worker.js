var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// vendor/astra-photoshell-2026-11-14_2116/src/vendor/meshopt_simplifier.mjs
var meshopt_simplifier_exports = {};
__export(meshopt_simplifier_exports, {
  MeshoptSimplifier: () => MeshoptSimplifier
});
var MeshoptSimplifier;
var init_meshopt_simplifier = __esm({
  "vendor/astra-photoshell-2026-11-14_2116/src/vendor/meshopt_simplifier.mjs"() {
    MeshoptSimplifier = (function() {
      "use strict";
      var wasm = "b9H79Tebbbetm9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gvuuuuue999Gvuuuuueu9Gquuuuuuu99uueu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9GiuuueuiOHdilvorlwiDqkbxxbelve9Weiiviebeoweuec:G:Pdkr:Tewo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95br8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bwQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bDX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2Wbqa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbkl79IV9RbxDwebcekdzsq;B:xeHdbkM9Hi8Au8A99Au8Jjjjjbc;W;qb9Rgs8Kjjjjbcbhzascxfcbc;Kbz:ojjjb8AdnabaeSmbabaeadcdtz:njjjb8AkdndnamcdGmbascxfhHcbhOxekasalcrfci4gecbyd:m:jjjbHjjjjbbgABdxasceBd2aAcbaez:ojjjbhCcbhlcbhednadTmbcbhlabheadhAinaCaeydbgXci4fgQaQRbbgQceaXcrGgXtV86bbaQcu7aX4ceGalfhlaeclfheaAcufgAmbkcualcdtalcFFFFi0EhekascCfhHasaecbyd:m:jjjbHjjjjbbgOBdzascdBd2alcd4alfhXcehAinaAgecethAaeaX6mbkcdhzcbhLascuaecdtgAaecFFFFi0Ecbyd:m:jjjbHjjjjbbgXBdCasciBd2aXcFeaAz:ojjjbhKdnadTmbaecufhYcbh8AindndnaKabaLcdtfgEydbgQc:v;t;h;Ev2aYGgXcdtfgCydbgAcuSmbceheinaOaAcdtfydbaQSmdaXaefhAaecefheaKaAaYGgXcdtfgCydbgAcu9hmbkkaOa8AcdtfaQBdbaCa8ABdba8AhAa8Acefh8AkaEaABdbaLcefgLad9hmbkkaKcbyd1:jjjbH:bjjjbbascdBd2kcbh3aHcualcefgecdtaecFFFFi0Ecbyd:m:jjjbHjjjjbbg5Bdbasa5BdlasazceVgeBd2ascxfaecdtfcuadcitadcFFFFe0Ecbyd:m:jjjbHjjjjbbg8EBdbasa8EBdwasazcdfgeBd2asclfabadalcbz:cjjjbascxfaecdtfcualcdtgealcFFFFi0Eg8Fcbyd:m:jjjbHjjjjbbgABdbasazcifgXBd2ascxfaXcdtfa8Fcbyd:m:jjjbHjjjjbbgaBdbasazclVBd2aAaaaialavaOascxfz:djjjbalcbyd:m:jjjbHjjjjbbhCascxfasyd2ghcdtfaCBdbasahcefgXBd2ascxfaXcdtfa8Fcbyd:m:jjjbHjjjjbbgXBdbasahcdfgQBd2ascxfaQcdtfa8Fcbyd:m:jjjbHjjjjbbgQBdbasahcifggBd2aXcFeaez:ojjjbh8JaQcFeaez:ojjjbh8KdnalTmba8Ecwfh8Lindna5a3gQcefg3cdtfydbgKa5aQcdtgefydbgXSmbaKaX9Rhza8EaXcitfhHa8Kaefh8Ma8JaefhEcbhYindndnaHaYcitfydbg8AaQ9hmbaEaQBdba8MaQBdbxekdna5a8Acdtg8NfgeclfydbgXaeydbgeSmba8EaecitgKfydbaQSmeaXae9Rhyaecu7aXfhLa8LaKfhXcbheinaLaeSmeaecefheaXydbhKaXcwfhXaKaQ9hmbkaeay6meka8Ka8NfgeaQa8AaeydbcuSEBdbaEa8AaQaEydbcuSEBdbkaYcefgYaz9hmbkka3al9hmbkaAhXaahQa8KhKa8JhYcbheindndnaeaXydbg8A9hmbdnaeaQydbg8A9hmbaYydbh8AdnaKydbgLcu9hmba8Acu9hmbaCaefcb86bbxikaCaefhEdnaeaLSmbaea8ASmbaEce86bbxikaEcl86bbxdkdnaeaaa8AcdtgLfydb9hmbdnaKydbgEcuSmbaeaESmbaYydbgzcuSmbaeazSmba8KaLfydbgHcuSmbaHa8ASmba8JaLfydbgLcuSmbaLa8ASmbdnaAaEcdtfydbg8AaAaLcdtfydb9hmba8AaAazcdtfydbgLSmbaLaAaHcdtfydb9hmbaCaefcd86bbxlkaCaefcl86bbxikaCaefcl86bbxdkaCaefcl86bbxekaCaefaCa8AfRbb86bbkaXclfhXaQclfhQaKclfhKaYclfhYalaecefge9hmbkdnaqTmbdndnaOTmbaOheaAhXalhQindnaqaeydbfRbbTmbaCaXydbfcl86bbkaeclfheaXclfhXaQcufgQmbxdkkaAhealhXindnaqRbbTmbaCaeydbfcl86bbkaqcefhqaeclfheaXcufgXmbkkaAhealhQaChXindnaCaeydbfRbbcl9hmbaXcl86bbkaeclfheaXcefhXaQcufgQmbkkamceGTmbaChealhXindnaeRbbce9hmbaecl86bbkaecefheaXcufgXmbkkascxfagcdtfcualcx2alc;v:Q;v:Qe0Ecbyd:m:jjjbHjjjjbbg3BdbasahclfgHBd2a3aialavaOz:ejjjbh8PdndnaDmbcbhgcbh8Lxekcbh8LawhecbhXindnaeIdbJbbbb9ETmbasc;Wbfa8LcdtfaXBdba8Lcefh8LkaeclfheaDaXcefgX9hmbkascxfaHcdtfcua8Lal2gecdtaecFFFFi0Ecbyd:m:jjjbHjjjjbbggBdbasahcvfgHBd2alTmba8LTmbarcd4hEdnaOTmba8Lcdthzcbh8AaghLinaoaOa8AcdtfydbaE2cdtfhYasc;WbfheaLhXa8LhQinaXaYaeydbcdtgKfIdbawaKfIdbNUdbaeclfheaXclfhXaQcufgQmbkaLazfhLa8Acefg8Aal9hmbxdkka8Lcdthzcbh8AaghLinaoa8AaE2cdtfhYasc;WbfheaLhXa8LhQinaXaYaeydbcdtgKfIdbawaKfIdbNUdbaeclfheaXclfhXaQcufgQmbkaLazfhLa8Acefg8Aal9hmbkkascxfaHcdtfcualc8S2gealc;D;O;f8U0EgQcbyd:m:jjjbHjjjjbbgXBdbasaHcefgKBd2aXcbaez:ojjjbhqdndndna8LTmbascxfaKcdtfaQcbyd:m:jjjbHjjjjbbgvBdbasaHcdfgXBd2avcbaez:ojjjb8AascxfaXcdtfcua8Lal2gecltgXaecFFFFb0Ecbyd:m:jjjbHjjjjbbgiBdbasaHcifBd2aicbaXz:ojjjb8AadmexdkcbhvcbhiadTmekcbhYabhXindna3aXclfydbg8Acx2fgeIdba3aXydbgLcx2fgQIdbgI:tg8Ra3aXcwfydbgEcx2fgKIdlaQIdlg8S:tgRNaKIdbaI:tg8UaeIdla8S:tg8VN:tg8Wa8WNa8VaKIdwaQIdwg8X:tg8YNaRaeIdwa8X:tg8VN:tgRaRNa8Va8UNa8Ya8RN:tg8Ra8RNMM:rg8UJbbbb9ETmba8Wa8U:vh8Wa8Ra8U:vh8RaRa8U:vhRkaqaAaLcdtfydbc8S2fgeaRa8U:rg8UaRNNg8VaeIdbMUdbaea8Ra8Ua8RNg8ZNg8YaeIdlMUdlaea8Wa8Ua8WNg80Ng81aeIdwMUdwaea8ZaRNg8ZaeIdxMUdxaea80aRNgBaeIdzMUdzaea80a8RNg80aeIdCMUdCaeaRa8Ua8Wa8XNaRaINa8Sa8RNMM:mg8SNgINgRaeIdKMUdKaea8RaINg8RaeId3MUd3aea8WaINg8WaeIdaMUdaaeaIa8SNgIaeId8KMUd8Kaea8UaeIdyMUdyaqaAa8Acdtfydbc8S2fgea8VaeIdbMUdbaea8YaeIdlMUdlaea81aeIdwMUdwaea8ZaeIdxMUdxaeaBaeIdzMUdzaea80aeIdCMUdCaeaRaeIdKMUdKaea8RaeId3MUd3aea8WaeIdaMUdaaeaIaeId8KMUd8Kaea8UaeIdyMUdyaqaAaEcdtfydbc8S2fgea8VaeIdbMUdbaea8YaeIdlMUdlaea81aeIdwMUdwaea8ZaeIdxMUdxaeaBaeIdzMUdzaea80aeIdCMUdCaeaRaeIdKMUdKaea8RaeId3MUd3aea8WaeIdaMUdaaeaIaeId8KMUd8Kaea8UaeIdyMUdyaXcxfhXaYcifgYad6mbkcbhzabhLinabazcdtfh8AcbhXinaCa8AaXc;a1jjbfydbcdtfydbgQfRbbhedndnaCaLaXfydbgKfRbbgYc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaYcufcFeGce0mba8JaKcdtfydbaQ9hmekdnaecufcFeGce0mba8KaQcdtfydbaK9hmekdnaYcv2aefc:G1jjbfRbbTmbaAaQcdtfydbaAaKcdtfydb0mekJbbacJbbacJbbjZaecFeGceSEaYceSEh80dna3a8AaXc;e1jjbfydbcdtfydbcx2fgeIdwa3aKcx2fgYIdwg8S:tg8Wa3aQcx2fgEIdwa8S:tgRaRNaEIdbaYIdbg8X:tg8Ra8RNaEIdlaYIdlg8V:tg8Ua8UNMMgINa8WaRNaeIdba8X:tg81a8RNa8UaeIdla8V:tg8ZNMMg8YaRN:tg8Wa8WNa81aINa8Ya8RN:tgRaRNa8ZaINa8Ya8UN:tg8Ra8RNMM:rg8UJbbbb9ETmba8Wa8U:vh8Wa8Ra8U:vh8RaRa8U:vhRkaqaAaKcdtfydbc8S2fgeaRa80aI:rNg8UaRNNg8YaeIdbMUdbaea8Ra8Ua8RNg80Ng81aeIdlMUdlaea8Wa8Ua8WNgINg8ZaeIdwMUdwaea80aRNg80aeIdxMUdxaeaIaRNgBaeIdzMUdzaeaIa8RNg83aeIdCMUdCaeaRa8Ua8Wa8SNaRa8XNa8Va8RNMM:mg8SNgINgRaeIdKMUdKaea8RaINg8RaeId3MUd3aea8WaINg8WaeIdaMUdaaeaIa8SNgIaeId8KMUd8Kaea8UaeIdyMUdyaqaAaQcdtfydbc8S2fgea8YaeIdbMUdbaea81aeIdlMUdlaea8ZaeIdwMUdwaea80aeIdxMUdxaeaBaeIdzMUdzaea83aeIdCMUdCaeaRaeIdKMUdKaea8RaeId3MUd3aea8WaeIdaMUdaaeaIaeId8KMUd8Kaea8UaeIdyMUdykaXclfgXcx9hmbkaLcxfhLazcifgzad6mbka8LTmbcbhLinJbbbbh8Xa3abaLcdtfgeclfydbgEcx2fgXIdwa3aeydbgzcx2fgQIdwg8Z:tg8Ra8RNaXIdbaQIdbgB:tg8Wa8WNaXIdlaQIdlg83:tg8Ua8UNMMg80a3aecwfydbgHcx2fgeIdwa8Z:tgINa8Ra8RaINa8WaeIdbaB:tg8SNa8UaeIdla83:tg8VNMMgRN:tJbbbbJbbjZa80aIaINa8Sa8SNa8Va8VNMMg81NaRaRN:tg8Y:va8YJbbbb9BEg8YNhUa81a8RNaIaRN:ta8YNh85a80a8VNa8UaRN:ta8YNh86a81a8UNa8VaRN:ta8YNh87a80a8SNa8WaRN:ta8YNh88a81a8WNa8SaRN:ta8YNh89a8Wa8VNa8Sa8UN:tgRaRNa8UaINa8Va8RN:tgRaRNa8Ra8SNaIa8WN:tgRaRNMM:rJbbbZNhRagaza8L2gwcdtfhXagaHa8L2g8NcdtfhQagaEa8L2g5cdtfhKa8Z:mh8:a83:mhZaB:mhncbhYa8Lh8AJbbbbh8VJbbbbh8YJbbbbh80Jbbbbh81Jbbbbh8ZJbbbbhBJbbbbh83JbbbbhcJbbbbh9cinasc;WbfaYfgecwfaRa85aKIdbaXIdbgI:tg8UNaUaQIdbaI:tg8SNMg8RNUdbaeclfaRa87a8UNa86a8SNMg8WNUdbaeaRa89a8UNa88a8SNMg8UNUdbaecxfaRa8:a8RNaZa8WNaIana8UNMMMgINUdbaRa8Ra8WNNa81Mh81aRa8Ra8UNNa8ZMh8ZaRa8Wa8UNNaBMhBaRaIaINNa8XMh8XaRa8RaINNa8VMh8VaRa8WaINNa8YMh8YaRa8UaINNa80Mh80aRa8Ra8RNNa83Mh83aRa8Wa8WNNacMhcaRa8Ua8UNNa9cMh9caXclfhXaKclfhKaQclfhQaYczfhYa8Acufg8Ambkavazc8S2fgea9caeIdbMUdbaeacaeIdlMUdlaea83aeIdwMUdwaeaBaeIdxMUdxaea8ZaeIdzMUdzaea81aeIdCMUdCaea80aeIdKMUdKaea8YaeId3MUd3aea8VaeIdaMUdaaea8XaeId8KMUd8KaeaRaeIdyMUdyavaEc8S2fgea9caeIdbMUdbaeacaeIdlMUdlaea83aeIdwMUdwaeaBaeIdxMUdxaea8ZaeIdzMUdzaea81aeIdCMUdCaea80aeIdKMUdKaea8YaeId3MUd3aea8VaeIdaMUdaaea8XaeId8KMUd8KaeaRaeIdyMUdyavaHc8S2fgea9caeIdbMUdbaeacaeIdlMUdlaea83aeIdwMUdwaeaBaeIdxMUdxaea8ZaeIdzMUdzaea81aeIdCMUdCaea80aeIdKMUdKaea8YaeId3MUd3aea8VaeIdaMUdaaea8XaeId8KMUd8KaeaRaeIdyMUdyaiawcltfh8AcbhXa8LhKina8AaXfgeasc;WbfaXfgQIdbaeIdbMUdbaeclfgYaQclfIdbaYIdbMUdbaecwfgYaQcwfIdbaYIdbMUdbaecxfgeaQcxfIdbaeIdbMUdbaXczfhXaKcufgKmbkaia5cltfh8AcbhXa8LhKina8AaXfgeasc;WbfaXfgQIdbaeIdbMUdbaeclfgYaQclfIdbaYIdbMUdbaecwfgYaQcwfIdbaYIdbMUdbaecxfgeaQcxfIdbaeIdbMUdbaXczfhXaKcufgKmbkaia8Ncltfh8AcbhXa8LhKina8AaXfgeasc;WbfaXfgQIdbaeIdbMUdbaeclfgYaQclfIdbaYIdbMUdbaecwfgYaQcwfIdbaYIdbMUdbaecxfgeaQcxfIdbaeIdbMUdbaXczfhXaKcufgKmbkaLcifgLad6mbkkcbhQdndnamcwGgJmbJbbbbh8Vcbh9ecbhocbhhxekcbh9ea8Fcbyd:m:jjjbHjjjjbbhhascxfasyd2gecdtfahBdbasaecefgXBd2ascxfaXcdtfcuahalabadaAz:fjjjbgKcltaKcjjjjiGEcbyd:m:jjjbHjjjjbbgoBdbasaecdfBd2aoaKaha3alz:gjjjbJFFuuh8VaKTmbaoheaKhXinaeIdbgRa8Va8VaR9EEh8VaeclfheaXcufgXmbkaKh9ekasydlhTdnalTmbaTclfheaTydbhKaChXalhYcbhQincbaeydbg8AaK9RaXRbbcpeGEaQfhQaXcefhXaeclfhea8AhKaYcufgYmbkaQce4hQkcuadaQ9RcifgScx2aSc;v:Q;v:Qe0Ecbyd:m:jjjbHjjjjbbhDascxfasyd2g9hcdtfaDBdbasa9hcefgeBd2ascxfaecdtfcuaScdtaScFFFFi0Ecbyd:m:jjjbHjjjjbbgrBdbasa9hcdfgeBd2ascxfaecdtfa8Fcbyd:m:jjjbHjjjjbbgyBdbasa9hcifgeBd2ascxfaecdtfalcbyd:m:jjjbHjjjjbbg9iBdbasa9hclfg6Bd2axaxNa8PJbbjZamclGEgUaUN:vh9cJbbbbhcdnadak9nmbdnaSci6mba8Lclth9kaDcwfh0Jbbbbh83JbbbbhcinasclfabadalaAz:cjjjbabhzcbh8Ecbh8Finaba8FcdtfhHcbheindnaAazaefydbgQcdtgEfydbgYaAaHaec;q1jjbfydbcdtfydbgXcdtgwfydbg8ASmbaCaXfRbbgLcv2aCaQfRbbgKfc;G1jjbfRbbg5aKcv2aLfg8Nc;G1jjbfRbbg8MVcFeGTmbdna8AaY9nmba8Nc:G1jjbfRbbcFeGmekaKcufhYdnaKaL9hmbaYcFeGce0mba8JaEfydbaX9hmekdndnaKclSmbaLcl9hmekdnaYcFeGce0mba8JaEfydbaX9hmdkaLcufcFeGce0mba8KawfydbaQ9hmekaDa8Ecx2fgKaXaQa8McFeGgYEBdlaKaQaXaYEBdbaKaYa5Gcb9hBdwa8Ecefh8Ekaeclfgecx9hmbkdna8Fcifg8Fad9pmbazcxfhza8EcifaS9nmekka8ETmdcbhLinaqaAaDaLcx2fgKydbgYcdtgzfydbc8S2fgeIdwa3aKydlg8Acx2fgXIdwg8WNaeIdzaXIdbg8UNaeIdaMgRaRMMa8WNaeIdlaXIdlgINaeIdCa8WNaeId3MgRaRMMaINaeIdba8UNaeIdxaINaeIdKMgRaRMMa8UNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8R:va8RJbbbb9BEh8RdndnaKydwgEmbJFFuuh8YxekJbbbbJbbjZaqaAa8Acdtfydbc8S2fgeIdyg8S:va8SJbbbb9BEaeIdwa3aYcx2fgXIdwg8SNaeIdzaXIdbg8XNaeIdaMg8Ya8YMMa8SNaeIdlaXIdlg8YNaeIdCa8SNaeId3Mg8Sa8SMMa8YNaeIdba8XNaeIdxa8YNaeIdKMg8Sa8SMMa8XNaeId8KMMM:lNh8Yka8RaRNh80dna8LTmbavaYc8S2fgQIdwa8WNaQIdza8UNaQIdaMgRaRMMa8WNaQIdlaINaQIdCa8WNaQId3MgRaRMMaINaQIdba8UNaQIdxaINaQIdKMgRaRMMa8UNaQId8KMMMhRaga8Aa8L2gHcdtfhXaiaYa8L2gwcltfheaQIdyh8Sa8LhQinaXIdbg8Ra8Ra8SNaecxfIdba8WaecwfIdbNa8UaeIdbNaIaeclfIdbNMMMg8Ra8RM:tNaRMhRaXclfhXaeczfheaQcufgQmbkdndnaEmbJbbbbh8Rxekava8Ac8S2fgQIdwa3aYcx2fgeIdwg8UNaQIdzaeIdbgINaQIdaMg8Ra8RMMa8UNaQIdlaeIdlg8SNaQIdCa8UNaQId3Mg8Ra8RMMa8SNaQIdbaINaQIdxa8SNaQIdKMg8Ra8RMMaINaQId8KMMMh8RagawcdtfhXaiaHcltfheaQIdyh8Xa8LhQinaXIdbg8Wa8Wa8XNaecxfIdba8UaecwfIdbNaIaeIdbNa8SaeclfIdbNMMMg8Wa8WM:tNa8RMh8RaXclfhXaeczfheaQcufgQmbka8R:lh8Rka80aR:lMh80a8Ya8RMh8YaCaYfRbbcd9hmbdna8Ka8Ja8Jazfydba8ASEaaazfydbgHcdtfydbgzcu9hmbaaa8AcdtfydbhzkavaHc8S2fgQIdwa3azcx2fgeIdwg8WNaQIdzaeIdbg8UNaQIdaMgRaRMMa8WNaQIdlaeIdlgINaQIdCa8WNaQId3MgRaRMMaINaQIdba8UNaQIdxaINaQIdKMgRaRMMa8UNaQId8KMMMhRagaza8L2gwcdtfhXaiaHa8L2g8NcltfheaQIdyh8Sa8LhQinaXIdbg8Ra8Ra8SNaecxfIdba8WaecwfIdbNa8UaeIdbNaIaeclfIdbNMMMg8Ra8RM:tNaRMhRaXclfhXaeczfheaQcufgQmbkdndnaEmbJbbbbh8Rxekavazc8S2fgQIdwa3aHcx2fgeIdwg8UNaQIdzaeIdbgINaQIdaMg8Ra8RMMa8UNaQIdlaeIdlg8SNaQIdCa8UNaQId3Mg8Ra8RMMa8SNaQIdbaINaQIdxa8SNaQIdKMg8Ra8RMMaINaQId8KMMMh8Raga8NcdtfhXaiawcltfheaQIdyh8Xa8LhQinaXIdbg8Wa8Wa8XNaecxfIdba8UaecwfIdbNaIaeIdbNa8SaeclfIdbNMMMg8Wa8WM:tNa8RMh8RaXclfhXaeczfheaQcufgQmbka8R:lh8Rka80aR:lMh80a8Ya8RMh8YkaKa80a8Ya80a8Y9FgeEUdwaKa8AaYaeaETVgeEBdlaKaYa8AaeEBdbaLcefgLa8E9hmbkasc;Wbfcbcj;qbz:ojjjb8Aa0hea8EhXinasc;WbfaeydbcA4cF8FGgQcFAaQcFA6EcdtfgQaQydbcefBdbaecxfheaXcufgXmbkcbhecbhXinasc;WbfaefgQydbhKaQaXBdbaKaXfhXaeclfgecj;qb9hmbkcbhea0hXinasc;WbfaXydbcA4cF8FGgQcFAaQcFA6EcdtfgQaQydbgQcefBdbaraQcdtfaeBdbaXcxfhXa8Eaecefge9hmbkadak9RgQci9Uh9mdnalTmbcbheayhXinaXaeBdbaXclfhXalaecefge9hmbkkcbh9na9icbalz:ojjjbh8FaQcO9Uh9oa9mce4h9pasydwh9qcbh8Mcbh5dninaDara5cdtfydbcx2fg8NIdwgRa9c9Emea8Ma9m9pmeJFFuuh8Rdna9pa8E9pmbaDara9pcdtfydbcx2fIdwJbb;aZNh8RkdnaRa8R9ETmbaRac9ETmba8Ma9o0mdkdna8FaAa8NydlgHcdtg9rfydbgKfg9sRbba8FaAa8Nydbgzcdtg9tfydbgefg9uRbbVmbaCazfRbbh9vdnaTaecdtfgXclfydbgQaXydbgXSmbaQaX9RhYa3aKcx2fhLa3aecx2fhEa9qaXcitfhecbhXcehwdnindnayaeydbcdtfydbgQaKSmbayaeclfydbcdtfydbg8AaKSmbaQa8ASmba3a8Acx2fg8AIdba3aQcx2fgQIdbg8W:tgRaEIdlaQIdlg8U:tg8XNaEIdba8W:tg8Ya8AIdla8U:tg8RN:tgIaRaLIdla8U:tg80NaLIdba8W:tg81a8RN:tg8UNa8RaEIdwaQIdwg8S:tg8ZNa8Xa8AIdwa8S:tg8WN:tg8Xa8RaLIdwa8S:tgBNa80a8WN:tg8RNa8Wa8YNa8ZaRN:tg8Sa8Wa81NaBaRN:tgRNMMaIaINa8Xa8XNa8Sa8SNMMa8Ua8UNa8Ra8RNaRaRNMMN:rJbbj8:N9FmdkaecwfheaXcefgXaY6hwaYaX9hmbkkawceGTmba9pcefh9pxekdndndndna9vc9:fPdebdkazheinayaecdtgefaHBdbaaaefydbgeaz9hmbxikkdna8Ka8Ja8Ja9tfydbaHSEaaa9tfydbgzcdtfydbgecu9hmbaaa9rfydbhekaya9tfaHBdbaehHkayazcdtfaHBdbka9uce86bba9sce86bba8NIdwgRacacaR9DEhca9ncefh9ncecda9vceSEa8Mfh8Mka5cefg5a8E9hmbkka9nTmddnalTmbcbh8AcbhEindnayaEcdtgefydbgQaESmbaAaQcdtfydbhzdnaEaAaefydb9hgHmbaqazc8S2fgeaqaEc8S2fgXIdbaeIdbMUdbaeaXIdlaeIdlMUdlaeaXIdwaeIdwMUdwaeaXIdxaeIdxMUdxaeaXIdzaeIdzMUdzaeaXIdCaeIdCMUdCaeaXIdKaeIdKMUdKaeaXId3aeId3MUd3aeaXIdaaeIdaMUdaaeaXId8KaeId8KMUd8KaeaXIdyaeIdyMUdyka8LTmbavaQc8S2fgeavaEc8S2gwfgXIdbaeIdbMUdbaeaXIdlaeIdlMUdlaeaXIdwaeIdwMUdwaeaXIdxaeIdxMUdxaeaXIdzaeIdzMUdzaeaXIdCaeIdCMUdCaeaXIdKaeIdKMUdKaeaXId3aeId3MUd3aeaXIdaaeIdaMUdaaeaXId8KaeId8KMUd8KaeaXIdyaeIdyMUdya9kaQ2hLaihXa8LhKinaXaLfgeaXa8AfgQIdbaeIdbMUdbaeclfgYaQclfIdbaYIdbMUdbaecwfgYaQcwfIdbaYIdbMUdbaecxfgeaQcxfIdbaeIdbMUdbaXczfhXaKcufgKmbkaHmbJbbbbJbbjZaqawfgeIdygR:vaRJbbbb9BEaeIdwa3azcx2fgXIdwgRNaeIdzaXIdbg8RNaeIdaMg8Wa8WMMaRNaeIdlaXIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8RNaeIdxa8WNaeIdKMgRaRMMa8RNaeId8KMMM:lNgRa83a83aR9DEh83ka8Aa9kfh8AaEcefgEal9hmbkcbhXa8JheindnaeydbgQcuSmbdnaXayaQcdtgKfydbgQ9hmbcuhQa8JaKfydbgKcuSmbayaKcdtfydbhQkaeaQBdbkaeclfhealaXcefgX9hmbkcbhXa8KheindnaeydbgQcuSmbdnaXayaQcdtgKfydbgQ9hmbcuhQa8KaKfydbgKcuSmbayaKcdtfydbhQkaeaQBdbkaeclfhealaXcefgX9hmbkka83aca8LEh83cbhKabhecbhYindnayaeydbcdtfydbgXayaeclfydbcdtfydbgQSmbaXayaecwfydbcdtfydbg8ASmbaQa8ASmbabaKcdtfgLaXBdbaLcwfa8ABdbaLclfaQBdbaKcifhKkaecxfheaYcifgYad6mbkdndnaJTmbaKak9nmba8Va839FTmbcbhdabhecbhXindnaoahaeydbgQcdtfydbcdtfIdba839ETmbabadcdtfgYaQBdbaYclfaeclfydbBdbaYcwfaecwfydbBdbadcifhdkaecxfheaXcifgXaK6mbkJFFuuh8Va9eTmeaohea9ehXJFFuuhRinaeIdbg8RaRaRa8R9EEg8WaRa8Ra839EgQEhRa8Wa8VaQEh8VaeclfheaXcufgXmbxdkkaKhdkadak0mbxdkkasclfabadalaAz:cjjjbkdndnadak0mbadhXxekdnaJmbadhXxekdna8Va9c9FmbadhXxekina8VJbb;aZNgRa9caRa9c9DEh8WJbbbbhRdna9eTmbaohea9ehAinaeIdbg8RaRa8Ra8W9FEaRa8RaR9EEhRaeclfheaAcufgAmbkkcbhXabhecbhAindnaoahaeydbgQcdtfydbcdtfIdba8W9ETmbabaXcdtfgKaQBdbaKclfaeclfydbBdbaKcwfaecwfydbBdbaXcifhXkaecxfheaAcifgAad6mbkJFFuuh8Vdna9eTmbaohea9ehAJFFuuh8RinaeIdbg8Ua8Ra8Ra8U9EEgIa8Ra8Ua8W9EgQEh8RaIa8VaQEh8VaeclfheaAcufgAmbkkdnaXad9hmbadhXxdkaRacacaR9DEhcaXak9nmeaXhda8Va9c9FmbkkdnamcjjjjlGTmbaOmbaXTmbcbh8AabheinaCaeydbgKfRbbc3thLaecwfgEydbhAdndna8JaKcdtgHfydbaeclfgzydbgQSmbcbhYa8KaQcdtfydbaK9hmekcjjjj94hYkaeaLaYVaKVBdbaCaQfRbbc3thLdndna8JaQcdtfydbaASmbcbhYa8KaAcdtfydbaQ9hmekcjjjj94hYkazaLaYVaQVBdbaCaAfRbbc3thYdndna8JaAcdtfydbaKSmbcbhQa8KaHfydbaA9hmekcjjjj94hQkaEaYaQVaAVBdbaecxfhea8Acifg8AaX6mbkkdnaOTmbaXTmbaXheinabaOabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPaUac:rNUdbka9hcdtascxffcxfhednina6Tmeaeydbcbyd1:jjjbH:bjjjbbaec98fhea6cufh6xbkkasc;W;qbf8KjjjjbaXk;Yieouabydlhvabydbclfcbaicdtz:ojjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd:m:jjjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:ojjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd1:jjjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkawclfhwabclfhbaiaDcefgD9hmbkkk;Qodvuv998Jjjjjbca9Rgvczfcwfcbyd11jjbBdbavcb8Pdj1jjb83izavcwfcbydN1jjbBdbavcb8Pd:m1jjb83ibdnadTmbaicd4hodnabmbdnalTmbcbhrinaealarcdtfydbao2cdtfhwcbhiinavczfaifgDawaifIdbgqaDIdbgkakaq9EEUdbavaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkarcefgrad9hmbxikkaocdthrcbhwincbhiinavczfaifgDaeaifIdbgqaDIdbgkakaq9EEUdbavaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkaearfheawcefgwad9hmbxdkkdnalTmbcbhrinabarcx2fgiaealarcdtfydbao2cdtfgwIdbUdbaiawIdlUdlaiawIdwUdwcbhiinavczfaifgDawaifIdbgqaDIdbgkakaq9EEUdbavaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkarcefgrad9hmbxdkkaocdthlcbhraehwinabarcx2fgiaearao2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinavczfaifgDawaifIdbgqaDIdbgkakaq9EEUdbavaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkawalfhwarcefgrad9hmbkkJbbbbavIdbavIdzgk:tgqaqJbbbb9DEgqavIdlavIdCgx:tgmamaq9DEgqavIdwavIdKgm:tgPaPaq9DEhPdnabTmbadTmbJbbbbJbbjZaP:vaPJbbbb9BEhqinabaqabIdbak:tNUdbabclfgvaqavIdbax:tNUdbabcwfgvaqavIdbam:tNUdbabcxfhbadcufgdmbkkaPk:ZlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvc;a1jjbfydbcdtfydbcdtfydbhodnabalawavfydbcdtfydbgqcdtfgkydbgvaqSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnabaocdtfgkydbgvaoSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnabavfgDydbgvaxSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhvabhocbhkindndnavalydbgq9hmbdnavaoydbgq9hmbaoakBdbakcefhkxdkaoabaqcdtfydbBdbxekaoabaqcdtfydbBdbkaoclfhoalclfhlaeavcefgv9hmbkakk;Jiilud99duabcbaecltz:ojjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakclfgxaqaxIdbMUdbakcwfgxaDaxIdbMUdbakcxfgkakIdbJbbjZMUdbaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhraehkinarcxfgoIdbhDaocbBdbararIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbarclfgoaDaoIdbNUdbarcwfgoaDaoIdbNUdbarczfhrakcufgkmbkkdnalTmbinavadydbcltfgrcxfgkaicwfIdbarcwfIdb:tgDaDNaiIdbarIdb:tgDaDNaiclfIdbarclfIdb:tgDaDNMMgDakIdbgqaqaD9DEUdbadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhrinabarIdbUdbarczfhrabclfhbaecufgembkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbk:DCoDud99rue99iul998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:ojjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd:m:jjjbHjjjjbbgqBdxawceBd2aqaeadaicbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd:m:jjjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd:m:jjjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhmcbhCadhXcbhQinaChLaeamgKcufaeaK9iEaPgDcefaeaD9kEhYdndnadTmbaYcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhCxekcjjjj94hCkaCcCthCdndnaiclfIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhExekcjjjj94hEkaEcqtaCVhCdndnaicwfIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhExekcjjjj94hEkaeaCaEVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:ojjjbh3cbh5cbhPindna3axaPcdtfydbgCcm4aC7c:v;t;h;Ev2gics4ai7aAGgmcdtfgEydbgecuSmbaeaCSmbcehiina3amaifaAGgmcdtfgEydbgecuSmeaicefhiaeaC9hmbkkaEaCBdba5aecuSfh5aPcefgPad9hmbxdkkazcFeasz:ojjjb8Acbh5kaDaYa5ar0giEhPaLa5aiEhCdna5arSmbaYaKaiEgmaP9Rcd9imbdndnaQcl0mbdnaX:ZgOaL:Zg8A:taY:Yg8EaD:Y:tg8Fa8EaK:Y:tgaa5:ZghaH:tNNNaOaH:taaNa8Aah:tNa8AaH:ta8FNahaO:tNM:va8EMJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPamfcd9Theka5aXaiEhXaQcefgQcs9hmekkdndnaCmbcihicbhDxekcbhiawakcbyd:m:jjjbHjjjjbbg5BdKawclBd2aPcuf:Yh8AdndnadTmbaqhiaxheadhmindndnaiIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhCxekcjjjj94hCkaCcCthCdndnaiclfIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcqtaCVhCdndnaicwfIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaeaCaEVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:ojjjbh3cbhDcbhYindndndna3axaYcdtgKfydbgCcm4aC7c:v;t;h;Ev2gics4ai7aAGgmcdtfgEydbgecuSmbcehiinaxaecdtgefydbaCSmdamaifheaicefhia3aeaAGgmcdtfgEydbgecu9hmbkkaEaYBdbaDhiaDcefhDxeka5aefydbhika5aKfaiBdbaYcefgYad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:ojjjb8AcbhDcbhekawaecbyd:m:jjjbHjjjjbbgeBd3awcvBd2aecbaiz:ojjjbhEavcd4hKdnadTmbdnalTmbaKcdth3a5hCaqhealhmadhAinaEaCydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaCclfhCaecxfheama3fhmaAcufgAmbxdkka5hmaqheadhCinaEamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaCcufgCmbkkdnaDTmbaEhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhCawcuaDcdtgYaDcFFFFi0Egicbyd:m:jjjbHjjjjbbgeBdaawcoBd2awaicbyd:m:jjjbHjjjjbbg3Bd8KaecFeaYz:ojjjbhxdnadTmbJbbjZJbbjZa8A:vaPceSEaoNgOaONh8AaKcdthPalheina8Aaec;81jjbalEgmIdwaEa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndnaxaAcdtgifgmydbcuSmba3aifIdbaO9ETmekamaCBdba3aifaOUdbka5clfh5aqcxfhqaeaPfheadaCcefgC9hmbkkabaxaYz:njjjb8AcrhikaicdthiinaiTmeaic98fgiawcxffydbcbyd1:jjjbH:bjjjbbxbkkawc;Wbf8KjjjjbaDk:Ydidui99ducbhi8Jjjjjbca9Rglczfcwfcbyd11jjbBdbalcb8Pdj1jjb83izalcwfcbydN1jjbBdbalcb8Pd:m1jjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:ojjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk9teiucbcbyd:q:jjjbgeabcifc98GfgbBd:q:jjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:jjjbgeabcrfc94GfgbBd:q:jjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik9:eiuZbhedndncbyd:q:jjjbgdaecztgi9nmbcuheadai9RcFFifcz4nbcuSmekadhekcbabae9Rcifc98Gcbyd:q:jjjbfgdBd:q:jjjbdnadZbcztge9nmbadae9RcFFifcz4nb8Akkk:Iedbcjwk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbeeebeebebbeeebebbbbbebebbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbbbbbbbbbbc1Dkxebbbdbbb:GNbb";
      var wasmpack = new Uint8Array([
        32,
        0,
        65,
        2,
        1,
        106,
        34,
        33,
        3,
        128,
        11,
        4,
        13,
        64,
        6,
        253,
        10,
        7,
        15,
        116,
        127,
        5,
        8,
        12,
        40,
        16,
        19,
        54,
        20,
        9,
        27,
        255,
        113,
        17,
        42,
        67,
        24,
        23,
        146,
        148,
        18,
        14,
        22,
        45,
        70,
        69,
        56,
        114,
        101,
        21,
        25,
        63,
        75,
        136,
        108,
        28,
        118,
        29,
        73,
        115
      ]);
      if (typeof WebAssembly !== "object") {
        return {
          supported: false
        };
      }
      var instance;
      var ready = WebAssembly.instantiate(unpack(wasm), {}).then(function(result) {
        instance = result.instance;
        instance.exports.__wasm_call_ctors();
      });
      function unpack(data) {
        var result = new Uint8Array(data.length);
        for (var i = 0; i < data.length; ++i) {
          var ch = data.charCodeAt(i);
          result[i] = ch > 96 ? ch - 97 : ch > 64 ? ch - 39 : ch + 4;
        }
        var write = 0;
        for (var i = 0; i < data.length; ++i) {
          result[write++] = result[i] < 60 ? wasmpack[result[i]] : (result[i] - 60) * 64 + result[++i];
        }
        return result.buffer.slice(0, write);
      }
      function assert(cond) {
        if (!cond) {
          throw new Error("Assertion failed");
        }
      }
      function bytes(view) {
        return new Uint8Array(view.buffer, view.byteOffset, view.byteLength);
      }
      function reorder(fun, indices, vertices) {
        var sbrk = instance.exports.sbrk;
        var ip = sbrk(indices.length * 4);
        var rp = sbrk(vertices * 4);
        var heap = new Uint8Array(instance.exports.memory.buffer);
        var indices8 = bytes(indices);
        heap.set(indices8, ip);
        var unique = fun(rp, ip, indices.length, vertices);
        heap = new Uint8Array(instance.exports.memory.buffer);
        var remap = new Uint32Array(vertices);
        new Uint8Array(remap.buffer).set(heap.subarray(rp, rp + vertices * 4));
        indices8.set(heap.subarray(ip, ip + indices.length * 4));
        sbrk(ip - sbrk(0));
        for (var i = 0; i < indices.length; ++i) indices[i] = remap[indices[i]];
        return [remap, unique];
      }
      function maxindex(source) {
        var result = 0;
        for (var i = 0; i < source.length; ++i) {
          var index = source[i];
          result = result < index ? index : result;
        }
        return result;
      }
      function simplify(fun, indices, index_count, vertex_positions, vertex_count, vertex_positions_stride, target_index_count, target_error, options) {
        var sbrk = instance.exports.sbrk;
        var te = sbrk(4);
        var ti = sbrk(index_count * 4);
        var sp = sbrk(vertex_count * vertex_positions_stride);
        var si = sbrk(index_count * 4);
        var heap = new Uint8Array(instance.exports.memory.buffer);
        heap.set(bytes(vertex_positions), sp);
        heap.set(bytes(indices), si);
        var result = fun(ti, si, index_count, sp, vertex_count, vertex_positions_stride, target_index_count, target_error, options, te);
        heap = new Uint8Array(instance.exports.memory.buffer);
        var target = new Uint32Array(result);
        bytes(target).set(heap.subarray(ti, ti + result * 4));
        var error = new Float32Array(1);
        bytes(error).set(heap.subarray(te, te + 4));
        sbrk(te - sbrk(0));
        return [target, error[0]];
      }
      function simplifyAttr(fun, indices, index_count, vertex_positions, vertex_count, vertex_positions_stride, vertex_attributes, vertex_attributes_stride, attribute_weights, vertex_lock, target_index_count, target_error, options) {
        var sbrk = instance.exports.sbrk;
        var te = sbrk(4);
        var ti = sbrk(index_count * 4);
        var sp = sbrk(vertex_count * vertex_positions_stride);
        var sa = sbrk(vertex_count * vertex_attributes_stride);
        var sw = sbrk(attribute_weights.length * 4);
        var si = sbrk(index_count * 4);
        var vl = vertex_lock ? sbrk(vertex_count) : 0;
        var heap = new Uint8Array(instance.exports.memory.buffer);
        heap.set(bytes(vertex_positions), sp);
        heap.set(bytes(vertex_attributes), sa);
        heap.set(bytes(attribute_weights), sw);
        heap.set(bytes(indices), si);
        if (vertex_lock) {
          heap.set(bytes(vertex_lock), vl);
        }
        var result = fun(
          ti,
          si,
          index_count,
          sp,
          vertex_count,
          vertex_positions_stride,
          sa,
          vertex_attributes_stride,
          sw,
          attribute_weights.length,
          vl,
          target_index_count,
          target_error,
          options,
          te
        );
        heap = new Uint8Array(instance.exports.memory.buffer);
        var target = new Uint32Array(result);
        bytes(target).set(heap.subarray(ti, ti + result * 4));
        var error = new Float32Array(1);
        bytes(error).set(heap.subarray(te, te + 4));
        sbrk(te - sbrk(0));
        return [target, error[0]];
      }
      function simplifyScale(fun, vertex_positions, vertex_count, vertex_positions_stride) {
        var sbrk = instance.exports.sbrk;
        var sp = sbrk(vertex_count * vertex_positions_stride);
        var heap = new Uint8Array(instance.exports.memory.buffer);
        heap.set(bytes(vertex_positions), sp);
        var result = fun(sp, vertex_count, vertex_positions_stride);
        sbrk(sp - sbrk(0));
        return result;
      }
      function simplifyPoints(fun, vertex_positions, vertex_count, vertex_positions_stride, vertex_colors, vertex_colors_stride, color_weight, target_vertex_count) {
        var sbrk = instance.exports.sbrk;
        var ti = sbrk(target_vertex_count * 4);
        var sp = sbrk(vertex_count * vertex_positions_stride);
        var sc = sbrk(vertex_count * vertex_colors_stride);
        var heap = new Uint8Array(instance.exports.memory.buffer);
        heap.set(bytes(vertex_positions), sp);
        if (vertex_colors) {
          heap.set(bytes(vertex_colors), sc);
        }
        var result = fun(ti, sp, vertex_count, vertex_positions_stride, sc, vertex_colors_stride, color_weight, target_vertex_count);
        heap = new Uint8Array(instance.exports.memory.buffer);
        var target = new Uint32Array(result);
        bytes(target).set(heap.subarray(ti, ti + result * 4));
        sbrk(ti - sbrk(0));
        return target;
      }
      var simplifyOptions = {
        LockBorder: 1,
        Sparse: 2,
        ErrorAbsolute: 4,
        Prune: 8,
        _InternalDebug: 1 << 30
        // internal, don't use!
      };
      return {
        ready,
        supported: true,
        compactMesh: function(indices) {
          assert(
            indices instanceof Uint32Array || indices instanceof Int32Array || indices instanceof Uint16Array || indices instanceof Int16Array
          );
          assert(indices.length % 3 == 0);
          var indices32 = indices.BYTES_PER_ELEMENT == 4 ? indices : new Uint32Array(indices);
          return reorder(instance.exports.meshopt_optimizeVertexFetchRemap, indices32, maxindex(indices) + 1);
        },
        simplify: function(indices, vertex_positions, vertex_positions_stride, target_index_count, target_error, flags) {
          assert(
            indices instanceof Uint32Array || indices instanceof Int32Array || indices instanceof Uint16Array || indices instanceof Int16Array
          );
          assert(indices.length % 3 == 0);
          assert(vertex_positions instanceof Float32Array);
          assert(vertex_positions.length % vertex_positions_stride == 0);
          assert(vertex_positions_stride >= 3);
          assert(target_index_count >= 0 && target_index_count <= indices.length);
          assert(target_index_count % 3 == 0);
          assert(target_error >= 0);
          var options = 0;
          for (var i = 0; i < (flags ? flags.length : 0); ++i) {
            assert(flags[i] in simplifyOptions);
            options |= simplifyOptions[flags[i]];
          }
          var indices32 = indices.BYTES_PER_ELEMENT == 4 ? indices : new Uint32Array(indices);
          var result = simplify(
            instance.exports.meshopt_simplify,
            indices32,
            indices.length,
            vertex_positions,
            vertex_positions.length / vertex_positions_stride,
            vertex_positions_stride * 4,
            target_index_count,
            target_error,
            options
          );
          result[0] = indices instanceof Uint32Array ? result[0] : new indices.constructor(result[0]);
          return result;
        },
        simplifyWithAttributes: function(indices, vertex_positions, vertex_positions_stride, vertex_attributes, vertex_attributes_stride, attribute_weights, vertex_lock, target_index_count, target_error, flags) {
          assert(
            indices instanceof Uint32Array || indices instanceof Int32Array || indices instanceof Uint16Array || indices instanceof Int16Array
          );
          assert(indices.length % 3 == 0);
          assert(vertex_positions instanceof Float32Array);
          assert(vertex_positions.length % vertex_positions_stride == 0);
          assert(vertex_positions_stride >= 3);
          assert(vertex_attributes instanceof Float32Array);
          assert(vertex_attributes.length % vertex_attributes_stride == 0);
          assert(vertex_attributes_stride >= 0);
          assert(vertex_lock == null || vertex_lock instanceof Uint8Array);
          assert(vertex_lock == null || vertex_lock.length == vertex_positions.length / vertex_positions_stride);
          assert(target_index_count >= 0 && target_index_count <= indices.length);
          assert(target_index_count % 3 == 0);
          assert(target_error >= 0);
          assert(Array.isArray(attribute_weights));
          assert(vertex_attributes_stride >= attribute_weights.length);
          assert(attribute_weights.length <= 32);
          for (var i = 0; i < attribute_weights.length; ++i) {
            assert(attribute_weights[i] >= 0);
          }
          var options = 0;
          for (var i = 0; i < (flags ? flags.length : 0); ++i) {
            assert(flags[i] in simplifyOptions);
            options |= simplifyOptions[flags[i]];
          }
          var indices32 = indices.BYTES_PER_ELEMENT == 4 ? indices : new Uint32Array(indices);
          var result = simplifyAttr(
            instance.exports.meshopt_simplifyWithAttributes,
            indices32,
            indices.length,
            vertex_positions,
            vertex_positions.length / vertex_positions_stride,
            vertex_positions_stride * 4,
            vertex_attributes,
            vertex_attributes_stride * 4,
            new Float32Array(attribute_weights),
            vertex_lock ? new Uint8Array(vertex_lock) : null,
            target_index_count,
            target_error,
            options
          );
          result[0] = indices instanceof Uint32Array ? result[0] : new indices.constructor(result[0]);
          return result;
        },
        getScale: function(vertex_positions, vertex_positions_stride) {
          assert(vertex_positions instanceof Float32Array);
          assert(vertex_positions.length % vertex_positions_stride == 0);
          assert(vertex_positions_stride >= 3);
          return simplifyScale(
            instance.exports.meshopt_simplifyScale,
            vertex_positions,
            vertex_positions.length / vertex_positions_stride,
            vertex_positions_stride * 4
          );
        },
        simplifyPoints: function(vertex_positions, vertex_positions_stride, target_vertex_count, vertex_colors, vertex_colors_stride, color_weight) {
          assert(vertex_positions instanceof Float32Array);
          assert(vertex_positions.length % vertex_positions_stride == 0);
          assert(vertex_positions_stride >= 3);
          assert(target_vertex_count >= 0 && target_vertex_count <= vertex_positions.length / vertex_positions_stride);
          if (vertex_colors) {
            assert(vertex_colors instanceof Float32Array);
            assert(vertex_colors.length % vertex_colors_stride == 0);
            assert(vertex_colors_stride >= 3);
            assert(vertex_positions.length / vertex_positions_stride == vertex_colors.length / vertex_colors_stride);
            return simplifyPoints(
              instance.exports.meshopt_simplifyPoints,
              vertex_positions,
              vertex_positions.length / vertex_positions_stride,
              vertex_positions_stride * 4,
              vertex_colors,
              vertex_colors_stride * 4,
              color_weight,
              target_vertex_count
            );
          } else {
            return simplifyPoints(
              instance.exports.meshopt_simplifyPoints,
              vertex_positions,
              vertex_positions.length / vertex_positions_stride,
              vertex_positions_stride * 4,
              void 0,
              0,
              0,
              target_vertex_count
            );
          }
        }
      };
    })();
  }
});

// vendor/astra-photoshell-2026-11-14_2116/src/photo-paint.mjs
var dot = (a, b) => a.reduce((n, v, i) => n + v * b[i], 0);
var linear = (v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
var lut = Float32Array.from({ length: 256 }, (_, i) => linear(i / 255));
function projectCard(q, points, nose, dz, src, axis, sign, res) {
  const diff = (p, o) => p.map((v2, i) => v2 - o[i]), u = diff(q[1], q[0]), v = diff(q[3], q[0]);
  const aa = dot(u, u), ab = dot(u, v), bb = dot(v, v), det = aa * bb - ab * ab;
  if (!(det > 1e-8)) throw Error("Degenerate texture quad.");
  const rowU = u.map((a, i) => (a * bb - v[i] * ab) / det), rowV = v.map((b, i) => (b * aa - u[i] * ab) / det);
  const w = Math.max(2, Math.round(res * Math.min(1, src.w / src.h))), h = Math.max(2, Math.round(res * Math.min(1, src.h / src.w)));
  const n = points.length / 3, px = new Float32Array(n), py = new Float32Array(n), z = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const k = 3 * i, x = points[k] - q[0][0], y = points[k + 1] + nose - q[0][1], s = points[k + 2] + dz - q[0][2];
    px[i] = (rowU[0] * x + rowU[1] * y + rowU[2] * s) * (w - 1);
    py[i] = (1 - rowV[0] * x - rowV[1] * y - rowV[2] * s) * (h - 1);
    z[i] = sign * points[k + axis];
  }
  return { w, h, px, py, z };
}
function visibility(p, faces) {
  const { w, h, px, py, z } = p, b = new Float32Array(w * h).fill(-Infinity);
  for (let i = 0; i < faces.length; i += 3) {
    const a = faces[i], d = faces[i + 1], e = faces[i + 2], x = px[a], y = py[a], dx = px[d] - x, dy = py[d] - y, ex = px[e] - x, ey = py[e] - y;
    const den = dx * ey - dy * ex;
    if (Math.abs(den) < 1e-8) continue;
    const x0 = Math.max(0, Math.ceil(Math.min(x, px[d], px[e]))), x1 = Math.min(w - 1, Math.floor(Math.max(x, px[d], px[e])));
    const y0 = Math.max(0, Math.ceil(Math.min(y, py[d], py[e]))), y1 = Math.min(h - 1, Math.floor(Math.max(y, py[d], py[e])));
    for (let j = y0; j <= y1; j++) for (let k = x0; k <= x1; k++) {
      const s = ((k - x) * ey - (j - y) * ex) / den, t = (dx * (j - y) - dy * (k - x)) / den;
      if (Math.min(s, t, 1 - s - t) < -1e-5) continue;
      const v = z[a] + s * (z[d] - z[a]) + t * (z[e] - z[a]), ix = j * w + k;
      b[ix] = Math.max(b[ix], v);
    }
  }
  return b;
}
function paintShell(out, job, res = 320) {
  const p = out.positions, f = out.indices, n = p.length / 3, norm = new Float32Array(p.length), colors = new Float32Array(p.length), weights = new Float32Array(n), perView = {};
  for (let k = 0; k < f.length; k += 3) {
    const a = f[k] * 3, b = f[k + 1] * 3, c = f[k + 2] * 3, dx = p[b] - p[a], dy = p[b + 1] - p[a + 1], dz = p[b + 2] - p[a + 2], ex = p[c] - p[a], ey = p[c + 1] - p[a + 1], ez = p[c + 2] - p[a + 2];
    const x = dy * ez - dz * ey, y = dz * ex - dx * ez, z = dx * ey - dy * ex;
    for (const i of [a, b, c]) {
      norm[i] += x;
      norm[i + 1] += y;
      norm[i + 2] += z;
    }
  }
  for (let i = 0; i < p.length; i += 3) {
    const len = Math.hypot(norm[i], norm[i + 1], norm[i + 2]) || 1;
    for (let j = 0; j < 3; j++) norm[i + j] /= len;
  }
  const flank = (k) => (job.flanks?.[k] ?? (k === "side" ? "right" : "left")) === "right" ? 1 : -1;
  for (const [key, axis, sign] of [["front", 1, -1], ["rear", 1, 1], ["side", 0, flank("side")], ["side2", 0, flank("side2")], ["top", 2, 1], ["under", 2, -1]]) {
    const im = job.images?.[key], q = job.CQ?.[key];
    if (!q || !im?.d) continue;
    const proj = projectCard(q, p, job.nose, job.roofZ - out.roofLocal, im, axis, sign, res), { w, h, px, py, z } = proj, depth = visibility(proj, f);
    let hits = 0;
    for (let i = 0; i < n; i++) {
      const k = 3 * i, cos = sign * norm[k + axis];
      if (cos < 0.14 || px[i] < 0 || px[i] > w - 1 || py[i] < 0 || py[i] > h - 1) continue;
      const x = Math.round(px[i]), y = Math.round(py[i]), d = depth[y * w + x];
      if (!Number.isFinite(d) || z[i] < d - Math.min(0.85, 0.25 / Math.max(0.25, cos))) continue;
      const ix = Math.round(px[i] * (im.w - 1) / (w - 1)), iy = Math.round(py[i] * (im.h - 1) / (h - 1)), t = iy * im.w + ix, alpha = (im.a?.[t] ?? im.d[4 * t + 3]) / 255;
      if (alpha < 0.5) continue;
      const weight = cos ** 4 * alpha;
      for (let j = 0; j < 3; j++) colors[k + j] += weight * lut[im.d[4 * t + j]];
      weights[i] += weight;
      hits++;
    }
    perView[key] = hits;
  }
  let colored = 0;
  for (let i = 0; i < n; i++) {
    if (weights[i]) colored++;
    for (let j = 0; j < 3; j++) colors[3 * i + j] = weights[i] ? colors[3 * i + j] / weights[i] : 0.34;
  }
  return { colors, coverage: colored / n, perView };
}

// vendor/astra-photoshell-2026-11-14_2116/src/photo_shell.mjs
(function(root) {
  "use strict";
  const clamp2 = (t, a, b) => Math.min(b, Math.max(a, t));
  function at(arr, u) {
    const i = clamp2(u, 0, 1) * (arr.length - 1), k = Math.floor(i);
    return arr[k] + (arr[Math.min(k + 1, arr.length - 1)] - arr[k]) * (i - k);
  }
  function filtered(arr, coef) {
    const out = Float64Array.from(arr);
    if (!coef) return out;
    for (let j = 0; j < 2; j++) {
      const old = out.slice();
      for (let i = 1; i < old.length - 1; i++) {
        const jump = Math.max(Math.abs(old[i] - old[i - 1]), Math.abs(old[i] - old[i + 1]));
        const mix = coef / (1 + (jump / 0.75) ** 4);
        out[i] += mix * ((old[i - 1] + old[i + 1]) / 2 - old[i]);
      }
    }
    return out;
  }
  function makeField(data, options = {}) {
    const { length: L, width: W, height: H } = data.body, p = { ...data.parameters, ...options };
    const finite = (v) => typeof v === "number" && Number.isFinite(v);
    if (![L, W, H, p.wall].every((v) => finite(v) && v > 0) || p.wall >= Math.min(W, H) / 2) throw Error("Invalid body dimensions or preview wall.");
    if (!["smooth", "boxy"].includes(p.style)) throw Error("Unknown shape style.");
    const keys = ["roofA", "roofB", "topLeft", "topRight", "underLeft", "underRight", "frontRoof", "rearRoof", "rimBaseA", "rimBaseB"];
    for (const k of keys) if (!data[k] || data[k].length < 2 || Array.from(data[k]).some((v) => !finite(v))) throw Error("Invalid profile " + k);
    const curves = Object.fromEntries(keys.map((k) => {
      const row = filtered(data[k], p.style === "smooth" ? 0.48 : 0.16);
      if (!p.photoFairing || k.startsWith("rim")) return [k, row];
      const width = p.style === "boxy" ? 2 : 3;
      const out = Array.from(row, (value, i) => {
        if (i === 0 || i === row.length - 1) return value;
        let sum = 0, weight = 0;
        for (let j = -width; j <= width; j++) {
          const w = width + 1 - Math.abs(j);
          sum += w * row[clamp2(i + j, 0, row.length - 1)];
          weight += w;
        }
        return sum / weight;
      });
      return [k, out];
    }));
    const fusion = clamp2(p.bottomEnvelopeWeight ?? 0.2, 0, 1), T = p.wall;
    let tilt = 0;
    if (p.photoFairing && p.style === "boxy") {
      const mid = curves.topLeft.map((v, i) => (v + curves.topRight[i]) / 2), samples = mid.length;
      let xy = 0, xx = 0, sy = 0, n = 0;
      for (let i = 0; i < samples; i++) {
        const u = i / (samples - 1);
        if (u < 0.12 || u > 0.88) continue;
        xy += (u - 0.5) * mid[i];
        xx += (u - 0.5) ** 2;
        sy += mid[i];
        n++;
      }
      const slope = xy / xx, mean = sy / n;
      let variance = 0, residual = 0;
      for (let i = 0; i < samples; i++) {
        const u = i / (samples - 1);
        if (u < 0.12 || u > 0.88) continue;
        variance += (mid[i] - mean) ** 2;
        residual += (mid[i] - mean - slope * (u - 0.5)) ** 2;
      }
      if (variance > 0 && residual < 0.18 * variance && Math.abs(slope) < 0.09 * L) tilt = slope;
    }
    function sectionRaw(u) {
      const l = at(curves.topLeft, u), r = at(curves.topRight, u);
      const wgt = fusion * Math.min(1, u / 0.08, (1 - u) / 0.08);
      const l2 = l + wgt * clamp2(at(curves.underLeft, u) - l, -1.5, 1.5);
      const r2 = r + wgt * clamp2(at(curves.underRight, u) - r, -1.5, 1.5);
      const crown = (at(curves.roofA, u) + at(curves.roofB, u)) * 0.5;
      return [l2 - tilt * (u - 0.5), r2 - tilt * (u - 0.5), crown];
    }
    const sampleCount = 401;
    let minX = 0, maxX = 0, roofMax = 0;
    for (let i = 0; i < sampleCount; i++) {
      const [l, r, z] = sectionRaw(i / (sampleCount - 1));
      minX = Math.min(minX, l);
      maxX = Math.max(maxX, r);
      roofMax = Math.max(roofMax, z);
    }
    const scaleX = W / (maxX - minX), center = (minX + maxX) * 0.5;
    const left = [], right = [], roof = [];
    for (let i = 0; i < sampleCount; i++) {
      const [l, r, z] = sectionRaw(i / (sampleCount - 1));
      left.push((l - center) * scaleX);
      right.push((r - center) * scaleX);
      roof.push(z * H / roofMax);
    }
    const cabinBase = Math.min(at(roof, 0.15), at(roof, 0.85), H * 0.71);
    const cap = data.roofConstraint;
    function coreRoof(x, z) {
      if (!cap?.lobes?.length) return z;
      return Math.min(z, H * cap.baseFraction * (1 - 0.14 * (2 * x / W) ** 2));
    }
    function ornaments2(x, y, bodyZ) {
      if (!cap?.lobes?.length) return null;
      const out = [], q = x / W + 0.5, u = y / L;
      for (const lobe of cap.lobes) {
        const t = (u - lobe.y0) / (lobe.y1 - lobe.y0);
        if (t <= 0 || t >= 1) continue;
        const dx = W * Math.abs(q - lobe.x);
        if (lobe.kind === "spike") {
          const fromTip = lobe.tipAtFront ? t : 1 - t;
          const rootCap = Math.sqrt(clamp2((1 - fromTip) / 0.12, 0, 1));
          const radius = W * lobe.radius * Math.sqrt(fromTip) * rootCap;
          if (dx >= radius) continue;
          const tipZ = H * lobe.tipZ, rootZ = Math.min(bodyZ + 0.3 * W * lobe.radius, H * lobe.footZ);
          const axial = clamp2(fromTip / 0.88, 0, 1);
          const center2 = tipZ + (rootZ - tipZ) * axial;
          const half = 1.35 * radius * Math.sqrt(1 - (dx / radius) ** 2);
          out.push([center2 - half, center2 + half, radius - dx]);
        } else {
          const ramp = Math.min(1, t / 0.2, (1 - t) / 0.2), radius = W * lobe.radius * Math.sqrt(ramp);
          if (dx >= radius) continue;
          const roof2 = H * at(lobe.heights, t), low = Math.min(bodyZ - 0.4, H * at(lobe.bottoms, t));
          const top = bodyZ + (roof2 - bodyZ) * Math.sqrt(1 - (dx / radius) ** 2) * Math.sqrt(ramp);
          out.push([low, top, radius - dx]);
        }
      }
      return out;
    }
    function upper(x, y) {
      const u = clamp2(y / L, 0, 1), l = at(left, u), r = at(right, u), z = at(roof, u);
      const q = clamp2((x - l) / Math.max(0.035, r - l), 0, 1), w = 1 - u;
      const endCap = at(curves.frontRoof, q) * w + at(curves.rearRoof, q) * u;
      const edge = Math.abs(2 * q - 1);
      if (p.hardIntersection) return Math.min(z, endCap);
      const cabinFraction = clamp2((z - cabinBase) / (H - cabinBase), 0, 1);
      const drop = (H - endCap) * (p.style === "smooth" ? 0.19 + 0.81 * cabinFraction : 0.1 + 0.9 * cabinFraction);
      const deckRound = p.style === "smooth" ? 0.48 * edge ** 4 : 0.12 * edge ** 8;
      let profile = z - drop - deckRound;
      if (p.archShoulder && edge > 0.45) {
        const low = rim(x, y), base = (1 - q) * at(curves.rimBaseA, u) + q * at(curves.rimBaseB, u);
        if (low > base + 0.15) {
          const weight = Math.min(1, (edge - 0.45) / 0.4) * Math.min(1, (low - base) / T);
          profile += weight * Math.max(0, Math.min(z, low + 1.8 * T) - profile);
        }
      }
      return coreRoof(x, profile);
    }
    function connectedRoof(x, y, top = upper(x, y), bands = ornaments2(x, y, top)) {
      let high = top;
      if (bands) {
        for (const [low, hi] of [...bands].sort((a, b) => a[0] - b[0])) if (low <= high) high = Math.max(high, hi);
      }
      return high;
    }
    function rim(x, y) {
      const u = clamp2(y / L, 0, 1), l = at(left, u), r = at(right, u);
      const side = clamp2((x - l) / Math.max(0.05, r - l), 0, 1);
      let z = at(curves.rimBaseA, u) * (1 - side) + at(curves.rimBaseB, u) * side;
      for (let i = 0; i < data.arches.sideA.length; i++) {
        const a = data.arches.sideA[i], b = data.arches.sideB[i];
        const start = a[0] * (1 - side) + b[0] * side, stop = a[1] * (1 - side) + b[1] * side;
        const t = (2 * y - start - stop) / (stop - start);
        if (Math.abs(t) < 1) {
          const exponent = a[3] * (1 - side) + b[3] * side;
          const apex = a[2] * (1 - side) + b[2] * side;
          z = Math.max(z, z + (apex - z) * Math.sqrt(Math.max(0, 1 - Math.abs(t) ** exponent)));
        }
      }
      return z;
    }
    const level = (x, y) => {
      const u = clamp2(y / L, 0, 1);
      return Math.min(x - at(left, u), at(right, u) - x, y, L - y);
    };
    const eps = 0.16;
    function column(x, y) {
      const top = upper(x, y), edge = level(x, y), low = rim(x, y);
      const topSlope = Math.hypot((upper(x + eps, y) - upper(x - eps, y)) / (2 * eps), (upper(x, y + eps) - upper(x, y - eps)) / (2 * eps), 1);
      const dPlan = edge / Math.max(1, Math.min(8, Math.hypot((level(x + eps, y) - level(x - eps, y)) / (2 * eps), (level(x, y + eps) - level(x, y - eps)) / (2 * eps))));
      return { top, topSlope, dPlan, low, ornaments: ornaments2(x, y, top) };
    }
    const endArches = [...data.arches.sideA, ...data.arches.sideB];
    const openings = (data.apertures || []).map((a) => {
      const nearest = endArches.length ? a.end === "front" ? Math.min(...endArches.map((v) => v[0])) : L - Math.max(...endArches.map((v) => v[1])) : a.depth + 2;
      return { ...a, cutDepth: Math.min(a.depth, Math.max(0.3, nearest - (a.pillar ?? 1))) };
    });
    function apertureAir(x, y, z) {
      let voidField = -1e3;
      for (const a of openings) {
        const depth = a.end === "front" ? y : L - y;
        if (depth > a.depth + 1) continue;
        const ux = Math.abs(x - (a.centerX ?? 0)) / (a.width / 2), uz = Math.abs(z - a.centerZ) / (a.height / 2);
        const profile = (1 - (ux ** a.shape + uz ** a.shape) ** (1 / a.shape)) * a.height / 2;
        voidField = Math.max(voidField, Math.min(a.cutDepth - depth, profile));
      }
      return voidField;
    }
    function field(x, y, z, c = column(x, y), stage = "shell") {
      const roofDist = (c.top - z) / c.topSlope;
      const rad = p.style === "smooth" ? p.edgeRounding ?? 0.45 : 0.07;
      const smoothMin = (a, b, k) => Math.min(a, b) - Math.max(k - Math.abs(a - b), 0) ** 2 / (4 * k);
      const skin = smoothMin(c.dPlan, roofDist, Math.max(1e-3, rad));
      if (stage === "envelope") return Math.min(skin, z);
      const cavity = c.innerRoof === void 0 ? skin - T : Math.min(c.dPlan - T, (c.innerRoof - z) / Math.max(1, c.topSlope));
      let result = Math.min(skin, -cavity, z - c.low, -apertureAir(x, y, z));
      return result;
    }
    function mountBase(f) {
      return upper(f.x, f.y) - T * column(f.x, f.y).topSlope;
    }
    const posts = (data.posts || []).filter((f) => [f.x, f.y, f.od, f.rise].every(finite) && f.od > 0 && f.rise > 0).map((f) => ({ ...f, baseZ: mountBase(f) }));
    for (const f of posts) {
      if (f.boreDepth != null || f.boreDiameter != null) {
        if (![f.boreDepth, f.boreDiameter].every((v) => finite(v) && v > 0) || f.boreDiameter >= f.od || f.boreDepth >= f.rise) throw Error("Invalid blind bore on " + f.id);
      }
    }
    function full(x, y, z, c = column(x, y)) {
      let result = field(x, y, z, c);
      if (c.ornaments) for (const [low, hi, edge] of c.ornaments) result = Math.max(result, Math.min(z - low, hi - z, edge));
      if (c.innerRoof !== void 0) {
        const air = Math.min(c.dPlan - T, (c.innerRoof - z) / Math.max(1, c.topSlope));
        result = Math.min(result, -air);
      }
      for (const f of posts) {
        const d = f.od / 2 - Math.hypot(x - f.x, y - f.y);
        if (d < -0.6) continue;
        const bottom = f.baseZ - f.rise;
        let stub = Math.min(d, z - bottom, (c.mountRoof ?? c.top) - 0.12 - z);
        if (f.boreDiameter) {
          const radialDistance = f.od / 2 - d;
          const boreAir = Math.min(f.boreDiameter / 2 - radialDistance, bottom + f.boreDepth - z);
          stub = Math.min(stub, -boreAir);
        }
        result = Math.max(result, stub);
      }
      return result;
    }
    return { column, field, full, mountBase, posts, upper, connectedRoof, rim, level, left, right, roof, dimensions: [W, L, H] };
  }
  if (typeof module !== "undefined" && module.exports) module.exports = { makeField };
  else root.RC101PhotoShell = { makeField };
})(globalThis);

// vendor/astra-photoshell-2026-11-14_2116/src/open-cavity.mjs
function makeOpenCavity(model, body, wall, step) {
  const { width, length } = body;
  const pitch2 = Math.min(step, wall / 3);
  const nx = Math.ceil(width / pitch2) + 5, ny = Math.ceil(length / pitch2) + 5;
  if (nx * ny > 6e5) throw Error("Cavity lookup exceeds preview budget.");
  const x0 = -width / 2 - 2 * pitch2, y0 = -2 * pitch2;
  const roof = new Float32Array(nx * ny), ceiling = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) roof[j * nx + i] = model.connectedRoof(x0 + i * pitch2, y0 + j * pitch2);
  const disk = [], r = Math.ceil(wall / pitch2);
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
    const d2 = pitch2 * pitch2 * (i * i + j * j);
    if (d2 < wall * wall) disk.push([i, j, Math.sqrt(wall * wall - d2)]);
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    let v = Infinity;
    for (const [dx, dy, dz] of disk) {
      const x = Math.min(nx - 1, Math.max(0, i + dx)), y = Math.min(ny - 1, Math.max(0, j + dy));
      v = Math.min(v, roof[y * nx + x] - dz);
    }
    ceiling[j * nx + i] = v;
  }
  return function innerRoof(x, y) {
    const xx = Math.max(0, Math.min(nx - 1.0001, (x - x0) / pitch2));
    const yy = Math.max(0, Math.min(ny - 1.0001, (y - y0) / pitch2));
    const i = Math.floor(xx), j = Math.floor(yy), u = xx - i, v = yy - j, k = j * nx + i;
    return (1 - v) * ((1 - u) * ceiling[k] + u * ceiling[k + 1]) + v * ((1 - u) * ceiling[k + nx] + u * ceiling[k + nx + 1]);
  };
}
function shelfField(p, x, y, z, c, wall) {
  const dx = Math.abs(x - p.x), dy = Math.abs(y - p.y);
  const footprint = Math.min(p.width / 2 - dx, p.length / 2 - dy);
  const thickness = p.thickness ?? wall;
  const face = Math.min(footprint, z - p.bottom, p.bottom + thickness - z);
  const returnField = p.returns === false ? -Infinity : Math.min(
    footprint,
    wall - (p.width / 2 - dx),
    z - p.bottom,
    (c.mountRoof ?? c.top) - 0.12 - z
  );
  return Math.min((c.mountRoof ?? c.top) - 0.12 - z, Math.max(face, returnField));
}

// vendor/astra-photoshell-2026-11-14_2116/src/reviewed_vehicle.mjs
(function(global) {
  "use strict";
  const clamp2 = (v, a, b) => Math.max(a, Math.min(b, v));
  function roundedRect(x, y, width, length, radius) {
    const a = Math.abs(x) - width / 2 + radius;
    const b = Math.abs(y) - length / 2 + radius;
    return radius - Math.hypot(Math.max(0, a), Math.max(0, b)) - Math.min(0, Math.max(a, b));
  }
  function makeVehicle(body) {
    const [length, width, height] = body.dimensions;
    const curves = [body.halfWidth, body.roof, body.shoulder, body.rim];
    if (![length, width, height, body.wall].every((v) => Number.isFinite(v) && v > 0) || curves.some((c) => c.length < 2 || !c.every(Number.isFinite))) throw Error("Invalid vehicle profile");
    const interpolate = (arr, y) => {
      const pos = clamp2(y / length, 0, 1) * (arr.length - 1), i = Math.floor(pos);
      return arr[i] + (arr[Math.min(i + 1, arr.length - 1)] - arr[i]) * (pos - i);
    };
    const half = (y) => interpolate(body.halfWidth, y);
    const top = (x, y) => {
      const crown = interpolate(body.roof, y), sill = interpolate(body.shoulder, y);
      const q = Math.min(1, Math.abs(x) / Math.max(0.1, half(y)));
      let surface = sill + (crown - sill) * Math.pow(Math.max(0, 1 - q ** body.crownExponent), 1.12);
      for (const f of body.fenderCrowns || []) {
        const long = (y - f.y) / f.radiusY, cross3 = (Math.abs(x) - f.offsetX) / f.radiusX;
        if (Math.abs(long) < 1 && Math.abs(cross3) < 1) surface += f.lift * (1 - long * long) ** 2 * (1 - cross3 * cross3) ** 2;
      }
      return surface;
    };
    const ends = body.shellEnds || [0, length], strokeSegments = [];
    for (const path of body.strokes) for (let i = 1; i < path.length; i++) {
      const a = path[i - 1], b = path[i];
      const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], n = dx * dx + dy * dy + dz * dz;
      strokeSegments.push({ a, b, dx, dy, dz, n, r: Math.max(a[3], b[3]) });
    }
    function column(x, y) {
      const h = half(y), zTop = top(x, y), e = 0.12;
      const slope = Math.hypot(1, (top(x + e, y) - top(x - e, y)) / (2 * e), (top(x, y + e) - top(x, y - e)) / (2 * e));
      const lateral = (h - Math.abs(x)) / Math.hypot(1, (half(y + e) - half(y - e)) / (2 * e));
      const plan = Math.min(lateral, y - ends[0], ends[1] - y);
      let rim = interpolate(body.rim, y);
      for (const [a, b, z] of body.arches) if (y > a && y < b) {
        const q = (2 * y - a - b) / (b - a);
        rim = Math.max(rim, rim + (z - rim) * Math.sqrt(1 - q * q));
      }
      const windows = [];
      for (const w of body.windows) {
        const side = w.face === "left" || w.face === "right";
        const loc = side ? y : x;
        if (loc < w.a - 1 || loc > w.b + 1) continue;
        const boundary2 = side ? (w.face === "left" ? -x : x) - h * 0.49 : w.face === "front" ? 4.1 - y : y - (length - 4.1);
        if (boundary2 > -0.7) windows.push([w, loc, boundary2]);
      }
      const solids = [];
      for (const p of body.pads) {
        const d = roundedRect(x - p.x, y - p.y, p.width, p.length, p.radius);
        if (d > -0.65) solids.push([d, p.bottom, zTop - 0.22]);
      }
      for (const p of body.features) {
        const cx = x - p.x, cy = y - p.y;
        const span = p.kind === "finPair" ? roundedRect(Math.abs(cx) - (p.pairWidth - p.bladeThickness) / 2, cy, p.bladeThickness, p.length, 0.18) : p.diameter / 2 - Math.hypot(cx, cy);
        if (span > -0.65) solids.push([span, p.tipZ, p.rootZ ?? zTop - 0.22]);
      }
      const strokes = strokeSegments.filter((s) => x >= Math.min(s.a[0], s.b[0]) - s.r - 0.8 && x <= Math.max(s.a[0], s.b[0]) + s.r + 0.8 && y >= Math.min(s.a[1], s.b[1]) - s.r - 0.8 && y <= Math.max(s.a[1], s.b[1]) + s.r + 0.8);
      return { x, y, zTop, slope, plan, rim, windows, solids, strokes };
    }
    function sample(c, z) {
      const topDist = (c.zTop - z) / c.slope, skin = Math.min(c.plan, topDist);
      let value = Math.min(skin, body.wall - skin, z - c.rim);
      for (const [w, loc, boundary2] of c.windows) {
        const shape = roundedRect(loc - (w.a + w.b) / 2, z - (w.top + w.bottom) / 2, w.b - w.a, w.top - w.bottom, w.radius);
        value = Math.min(value, -Math.min(boundary2, shape));
      }
      for (const [foot, lo, hi] of c.solids) value = Math.max(value, Math.min(foot, z - lo, hi - z));
      for (const { a, b, dx, dy, dz, n } of c.strokes) {
        const u = clamp2(((c.x - a[0]) * dx + (c.y - a[1]) * dy + (z - a[2]) * dz) / n, 0, 1);
        value = Math.max(value, a[3] + u * (b[3] - a[3]) - Math.hypot(c.x - a[0] - u * dx, c.y - a[1] - u * dy, z - a[2] - u * dz));
      }
      return value;
    }
    function statusAt(x, y, z) {
      const grips = body.features.filter((p) => p.usableGrip && z >= p.tipZ && z <= p.tipZ + p.usableGrip && (p.kind === "post" ? Math.hypot(x - p.x, y - p.y) <= p.diameter / 2 : Math.abs(y - p.y) <= p.length / 2 && Math.abs(Math.abs(x - p.x) - (p.pairWidth - p.bladeThickness) / 2) <= p.bladeThickness / 2));
      return { material: sample(column(x, y), z) > 0, grips: grips.map((f) => f.id) };
    }
    return { column, sample, statusAt };
  }
  if (typeof module !== "undefined" && module.exports) module.exports = { makeVehicle };
  else global.RC101ReviewedVehicle = { makeVehicle };
})(globalThis);

// vendor/astra-photoshell-2026-11-14_2116/src/profiles.mjs
(function(root) {
  "use strict";
  function profilesFromMasks(masks, dimensions, review, opts = {}) {
    const { width: W, height: H } = dimensions;
    const samples = opts.samples ?? 155, threshold = opts.threshold ?? 100;
    if (!Number.isInteger(samples) || samples < 9 || samples > 1025) throw Error("Invalid profile sample count.");
    function band(mask, byRow, n, axisLow, axisHigh, reverse = false, fallback = null) {
      const { w, h, a } = mask || {};
      if (!Number.isInteger(w) || !Number.isInteger(h) || w < 3 || h < 3 || !a || a.length !== w * h) throw Error("Missing or malformed registered mask.");
      const outer = byRow ? h : w, inner = byRow ? w : h, out = [];
      for (let i = 0; i < n; i++) {
        const pos = Math.round(i * (outer - 1) / (n - 1));
        let first = -1, last = -1;
        for (let j = 0; j < inner; j++) {
          const k = byRow ? pos * w + j : j * w + pos;
          if (a[k] >= threshold) {
            if (first < 0) first = j;
            last = j;
          }
        }
        if (first < 0) {
          out.push(null);
          continue;
        }
        const unit3 = (axisHigh - axisLow) / (inner - 1);
        out.push([axisLow + unit3 * (reverse ? inner - 1 - last : first), axisLow + unit3 * (reverse ? inner - 1 - first : last)]);
      }
      if (fallback) return out.map((pair, i) => pair ?? fallback[i]);
      const known = out.map((v, i) => v ? i : -1).filter((i) => i >= 0);
      if (known.length < n * 0.72) throw Error("Insufficient foreground coverage; check the view registration.");
      for (let i = 0; i < n; i++) if (!out[i]) {
        let a2 = i - 1, b = i + 1;
        while (a2 >= 0 && !out[a2]) a2--;
        while (b < n && !out[b]) b++;
        if (b - a2 > Math.max(6, 0.08 * n)) throw Error("Mask contains a large empty span; review the cutout.");
        if (a2 < 0) out[i] = out[b].slice();
        else if (b >= n) out[i] = out[a2].slice();
        else out[i] = out[a2].map((v, k) => v + (out[b][k] - v) * (i - a2) / (b - a2));
      }
      return out;
    }
    const top = band(masks.top, true, samples, -W / 2, W / 2);
    const under = masks.bottom ? band(masks.bottom, true, samples, -W / 2, W / 2, false, top) : top;
    const roof = (k) => band(masks[k], false, samples, 0, H, true).map((v) => v[1]);
    return {
      body: dimensions,
      topLeft: top.map((p) => p[0]),
      topRight: top.map((p) => p[1]),
      underLeft: under.map((p) => p[0]),
      underRight: under.map((p) => p[1]),
      roofA: roof("sideA"),
      roofB: roof("sideB"),
      frontRoof: roof("front"),
      rearRoof: roof("rear"),
      ...review,
      parameters: { wall: 1.1, style: "smooth", bottomEnvelopeWeight: masks.bottom ? 0.2 : 0, ...review.parameters }
    };
  }
  if (typeof module !== "undefined" && module.exports) module.exports = { profilesFromMasks };
  else root.RC101ShellProfiles = { profilesFromMasks };
})(globalThis);

// vendor/astra-photoshell-2026-11-14_2116/src/pair-marks.mjs
var RC101Underside = /* @__PURE__ */ (() => {
  const clamp2 = (x, a, b) => Math.min(b, Math.max(a, x));
  const dist2 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function solve(a) {
    const n = a.length;
    for (let col = 0; col < n; col++) {
      let k = col;
      for (let row = col + 1; row < n; row++) if (Math.abs(a[row][col]) > Math.abs(a[k][col])) k = row;
      [a[col], a[k]] = [a[k], a[col]];
      const pivot = a[col][col];
      if (!Number.isFinite(pivot) || Math.abs(pivot) < 1e-10) throw Error("These landmarks are too close or lie on one line.");
      for (let j = col; j <= n; j++) a[col][j] /= pivot;
      for (let row = 0; row < n; row++) if (row !== col) {
        const t = a[row][col];
        for (let j = col; j <= n; j++) a[row][j] -= t * a[col][j];
      }
    }
    return a.map((row) => row[n]);
  }
  function homography(src, dst) {
    let rows = [];
    for (let i = 0; i < 4; i++) {
      const [x, y] = src[i], [u, v] = dst[i];
      rows.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u], [0, 0, 0, x, y, 1, -v * x, -v * y, v]);
    }
    return [...solve(rows), 1];
  }
  function project2(h, x, y) {
    const k = h[6] * x + h[7] * y + h[8];
    return [(h[0] * x + h[1] * y + h[2]) / k, (h[3] * x + h[4] * y + h[5]) / k];
  }
  function checkQuad(q) {
    if (!q || q.length !== 4 || q.some((p) => p.length !== 2 || p.some((v) => !Number.isFinite(v)))) throw Error("Mark four landmarks in each photo.");
    const cross3 = q.map((a, i) => {
      const b = q[(i + 1) % 4], c = q[(i + 2) % 4];
      return (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
    });
    if (Math.min(...cross3) <= 2 && Math.max(...cross3) >= -2) throw Error("Use four spread-out landmarks around the rim, in matching perimeter order.");
  }
  function rectify(image, q, w, h) {
    const dst = [[0, 0], [w - 1, 0], [w - 1, h - 1], [0, h - 1]];
    const toPhoto = homography(dst, q), fromPhoto = homography(q, dst), a = new Float32Array(w * h);
    const src = image.data, iw = image.width, ih = image.height;
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
      let lum = function(k) {
        return 0.299 * src[k] + 0.587 * src[k + 1] + 0.114 * src[k + 2];
      };
      const [u, v] = project2(toPhoto, x, y), ix = clamp2(Math.floor(u), 0, iw - 2), iy = clamp2(Math.floor(v), 0, ih - 2);
      const dx = clamp2(u - ix, 0, 1), dy = clamp2(v - iy, 0, 1);
      const p = (iy * iw + ix) * 4;
      a[i] = (1 - dy) * (lum(p) * (1 - dx) + lum(p + 4) * dx) + dy * (lum(p + iw * 4) * (1 - dx) + lum(p + iw * 4 + 4) * dx);
    }
    const b = new Float32Array(a.length), gx = new Float32Array(a.length), gy = new Float32Array(a.length);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      let i = y * w + x;
      b[i] = (a[i - 1 - w] + 2 * a[i - w] + a[i + 1 - w] + 2 * a[i - 1] + 4 * a[i] + 2 * a[i + 1] + a[i + w - 1] + 2 * a[i + w] + a[i + w + 1]) / 16;
    }
    for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
      const i = y * w + x;
      gx[i] = (b[i + 1] - b[i - 1]) * 0.5;
      gy[i] = (b[i + w] - b[i - w]) * 0.5;
    }
    return { w, h, gx, gy, gray: b, toPhoto, fromPhoto };
  }
  function detectRound(m) {
    const { w, h, gray } = m, raw = [], n = w * h;
    const seen = new Uint8Array(n), queue = new Int32Array(n);
    for (const bright of [true, false]) for (let level = 14; level < 248; level += 10) {
      seen.fill(0);
      for (let i = 0; i < n; i++) {
        if (seen[i] || (bright ? gray[i] < level : gray[i] > level)) continue;
        let count = 1, head = 0, minX = w, minY = h, maxX = 0, maxY = 0, sx = 0, sy = 0, perim = 0, interior = 0;
        seen[i] = 1;
        queue[0] = i;
        while (head < count) {
          const p = queue[head++], x2 = p % w, y2 = Math.floor(p / w);
          sx += x2;
          sy += y2;
          interior += gray[p];
          minX = Math.min(minX, x2);
          maxX = Math.max(maxX, x2);
          minY = Math.min(minY, y2);
          maxY = Math.max(maxY, y2);
          for (let k = 0; k < 4; k++) {
            if (k === 0 && x2 === 0 || k === 1 && x2 === w - 1 || k === 2 && y2 === 0 || k === 3 && y2 === h - 1) {
              perim++;
              continue;
            }
            const v = p + (k === 0 ? -1 : k === 1 ? 1 : k === 2 ? -w : w);
            if (bright ? gray[v] < level : gray[v] > level) {
              perim++;
              continue;
            }
            if (!seen[v]) {
              seen[v] = 1;
              queue[count++] = v;
            }
          }
        }
        const bw = maxX - minX + 1, bh = maxY - minY + 1;
        if (count < 7 || bw > 29 || bh > 34 || minX < w * 0.09 || maxX > w * 0.91 || minY < 4 || maxY > h - 5) continue;
        const fill = count / (bw * bh), aspect = Math.min(bw, bh) / Math.max(bw, bh), compact = Math.min(1, 16 * count / (perim * perim));
        if (fill < 0.52 || aspect < 0.45 || compact < 0.49) continue;
        const x = sx / count, y = sy / count, ref = interior / count, steps = [];
        for (let k = 0; k < 16; k++) {
          const t = k * Math.PI / 8, xx = Math.round(x + Math.cos(t) * (bw * 0.68 + 1)), yy = Math.round(y + Math.sin(t) * (bh * 0.68 + 1));
          if (xx >= 0 && yy >= 0 && xx < w && yy < h) steps.push((bright ? 1 : -1) * (ref - gray[yy * w + xx]));
        }
        steps.sort((a, b) => a - b);
        const contrast = steps[4] * 0.45 + steps[8] * 0.55;
        if (contrast < 6) continue;
        const score = Math.sqrt(contrast) * Math.pow(compact, 1.6) * Math.sqrt(aspect) * Math.min(1, Math.sqrt(count) / 5);
        raw.push({ x, y, r: Math.sqrt(count / Math.PI), score, kind: "round", polarity: bright ? "bright" : "dark" });
      }
    }
    raw.sort((a, b) => b.score - a.score);
    const out = [];
    for (const d of raw) {
      const e = out.find((e2) => Math.hypot(d.x - e2.x, d.y - e2.y) < 0.92 * Math.max(e2.r, d.r) + 2);
      if (e) {
        e.stability++;
        continue;
      }
      out.push({ ...d, stability: 1 });
    }
    for (const e of out) e.score *= Math.min(2.4, 0.72 + Math.sqrt(e.stability) * 0.37);
    return out.sort((a, b) => b.score - a.score).slice(0, 72);
  }
  function detectEdges(m) {
    const { gx, gy, w, h } = m, raw = [];
    for (const horizontal of [false, true]) {
      const W = horizontal ? h : w, H = horizontal ? w : h, delta = horizontal ? w : 1;
      const grad = horizontal ? gy : gx;
      for (let u = 7; u < W - 8; u += 2) for (const thick of [3, 5, 8]) {
        let flush = function() {
          const len = last - first + 1;
          if (hits >= 15 && len >= 21 && len <= 0.64 * H && hits / len > 0.68) {
            const mid = (first + last) / 2, c = u + thick / 2;
            if ((horizontal ? mid : c) >= w * 0.14 && (horizontal ? mid : c) <= w * 0.86) raw.push({
              x: horizontal ? mid : c,
              y: horizontal ? c : mid,
              dx: horizontal ? len : thick,
              dy: horizontal ? thick : len,
              score: Math.min(total / hits, 32) * Math.sqrt(len / 25) * hits / len,
              kind: "strip"
            });
          }
          hits = 0;
          total = 0;
        };
        let first = 0, last = -9, total = 0, hits = 0, sign = 0;
        for (let v = 7; v < H - 7; v++) {
          const i = horizontal ? u * w + v : v * w + u, a = grad[i], b = grad[i + delta * thick];
          if (a * b >= 0 || Math.min(Math.abs(a), Math.abs(b)) < 3.3) continue;
          if (v - last > 4 || Math.sign(a) !== sign) flush();
          if (!hits) first = v;
          last = v;
          sign = Math.sign(a);
          total += Math.min(Math.abs(a), Math.abs(b));
          hits++;
        }
        flush();
      }
    }
    raw.sort((a, b) => b.score - a.score);
    const out = [];
    for (const d of raw) {
      if (out.every((e) => Math.abs(e.x - d.x) > (d.dx + e.dx) * 0.35 + 3 || Math.abs(e.y - d.y) > (d.dy + e.dy) * 0.35 + 3)) out.push(d);
      if (out.length >= 32) break;
    }
    return out;
  }
  function paired(plan, angle, w, h, kind) {
    const edges = [];
    plan.forEach((p, i) => angle.forEach((q, j) => {
      const dx = Math.abs(p.x - q.x), dy = Math.abs(p.y - q.y);
      if (dx > w * 0.081 || dy > h * 0.28) return;
      const size = kind === "round" ? Math.abs(Math.log(p.r / q.r)) : Math.abs(Math.log(Math.max(p.dx, p.dy) / Math.max(q.dx, q.dy)));
      if (size > 1.12 || kind === "strip" && p.dx > p.dy !== q.dx > q.dy) return;
      const cost = (dx / (0.052 * w)) ** 2 + (dy / (0.21 * h)) ** 2 + 0.85 * size ** 2;
      edges.push({ i, j, cost, quality: Math.sqrt(p.score * q.score) / (1 + cost) });
    }));
    edges.sort((a, b) => b.quality - a.quality);
    const usedP = /* @__PURE__ */ new Set(), usedA = /* @__PURE__ */ new Set(), out = [];
    for (const e of edges) {
      if (usedP.has(e.i) || usedA.has(e.j) || e.quality < (kind === "round" ? 2 : 4)) continue;
      usedP.add(e.i);
      usedA.add(e.j);
      const p = plan[e.i], q = angle[e.j];
      const ambiguous = edges.some((f) => (f.i === e.i || f.j === e.j) && f !== e && f.quality > e.quality * 0.8);
      out.push({ kind, plan: { ...p }, angle: { ...q }, score: +e.quality.toFixed(2), ambiguous });
    }
    return out;
  }
  function suggestFrame(image) {
    const { width, height, data } = image, step = Math.max(1, Math.round(Math.max(width, height) / 190));
    const w = Math.floor(width / step), h = Math.floor(height / step);
    const grid = new Uint8Array(w * h), r = new Float32Array(w * h), g = new Float32Array(w * h), br = [], bg = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      let red = 0, green = 0, blue = 0;
      for (let dy = 0; dy < step; dy += 2) for (let dx = 0; dx < step; dx += 2) {
        const j = ((y * step + dy) * width + x * step + dx) * 4;
        red += data[j];
        green += data[j + 1];
        blue += data[j + 2];
      }
      const sum = red + green + blue + 3;
      r[i] = (red + 1) / sum;
      g[i] = (green + 1) / sum;
      if ((x < w * 0.13 || x > w * 0.87) && y > h * 0.19 && y < h * 0.85) {
        br.push(r[i]);
        bg.push(g[i]);
      }
    }
    const median2 = (a2) => a2.sort((a3, b2) => a3 - b2)[a2.length >> 1];
    const mr = median2(br), mg = median2(bg), spread = median2(br.map((v) => Math.abs(v - mr))) + median2(bg.map((v) => Math.abs(v - mg)));
    const gate = clamp2(spread * 2.3, 0.047, 0.1);
    const radius = Math.max(1, Math.floor(h * 0.025));
    const localR = [], localG = [];
    for (let y = 0; y < h; y++) {
      let sr = [], sg = [];
      for (let yy2 = Math.max(0, y - radius); yy2 <= Math.min(h - 1, y + radius); yy2++)
        for (let x = 2; x < w - 2; x += 2) if (x < w * 0.11 || x > w * 0.89) {
          sr.push(r[yy2 * w + x]);
          sg.push(g[yy2 * w + x]);
        }
      localR[y] = median2(sr);
      localG[y] = median2(sg);
    }
    for (let y = Math.ceil(h * 0.06); y < h * 0.96; y++) for (let x = 2; x < w - 2; x++) {
      const i = y * w + x;
      grid[i] = Math.hypot(r[i] - localR[y], (g[i] - localG[y]) * 1.35) > gate ? 1 : 0;
    }
    const mask = new Uint8Array(w * h);
    for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
      const i = y * w + x;
      let hits = 0;
      for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) hits += grid[i + v * w + u];
      if (hits >= 5) mask[i] = 1;
    }
    let best = [], bestScore = 0;
    for (let i = 0; i < mask.length; i++) if (mask[i]) {
      const pts = [i];
      mask[i] = 0;
      let sx = 0, sy = 0;
      for (let j = 0; j < pts.length; j++) {
        const p = pts[j];
        sx += p % w;
        sy += Math.floor(p / w);
        for (const v of [p - 1, p + 1, p - w, p + w]) if (mask[v]) {
          mask[v] = 0;
          pts.push(v);
        }
      }
      if (pts.length < 50) continue;
      const d = Math.hypot(sx / pts.length / w - 0.5, sy / pts.length / h - 0.52);
      const score = pts.length * Math.max(0, 1 - 2 * d) ** 3;
      if (score > bestScore) {
        best = pts;
        bestScore = score;
      }
    }
    if (best.length < w * h * 0.014) return null;
    const xy = best.map((i) => [i % w, Math.floor(i / w)]);
    const mx = xy.reduce((s, p) => s + p[0], 0) / xy.length, my = xy.reduce((s, p) => s + p[1], 0) / xy.length;
    let xx = 0, yy = 0, xySum = 0;
    for (const [x, y] of xy) {
      xx += (x - mx) ** 2;
      yy += (y - my) ** 2;
      xySum += (x - mx) * (y - my);
    }
    const theta = 0.5 * Math.atan2(2 * xySum, xx - yy);
    let ax = Math.cos(theta), ay = Math.sin(theta);
    if (Math.abs(ax) > Math.abs(ay) ? ax > 0 : ay < 0) {
      ax = -ax;
      ay = -ay;
    }
    let bx = ay, by = -ax;
    const uv = xy.map(([x, y]) => [(x - mx) * bx + (y - my) * by, (x - mx) * ax + (y - my) * ay]);
    const quant = (a2, t) => a2.sort((a3, b2) => a3 - b2)[Math.floor((a2.length - 1) * t)];
    const v0 = quant(uv.map((p) => p[1]), 0.012), v1 = quant(uv.map((p) => p[1]), 0.988), dv = v1 - v0;
    const band = (v) => uv.filter((p) => Math.abs(p[1] - v) < dv * 0.15).map((p) => p[0]);
    const end = (v) => [quant(band(v), 0.035), quant(band(v), 0.965)];
    const a = end(v0), b = end(v1);
    const pt = (u, v) => [clamp2((mx + u * bx + v * ax) * step, 0, width - 1), clamp2((my + u * by + v * ay) * step, 0, height - 1)];
    return [pt(a[0], v0), pt(a[1], v0), pt(b[1], v1), pt(b[0], v1)];
  }
  function detect(planImage, angleImage, planQuad, angleQuad) {
    checkQuad(planQuad);
    checkQuad(angleQuad);
    const q = planQuad, ratio = (dist2(q[0], q[3]) + dist2(q[1], q[2])) / (dist2(q[0], q[1]) + dist2(q[3], q[2]));
    const w = 144, h = clamp2(Math.round(w * ratio), 160, 544);
    const plan = rectify(planImage, q, w, h), angle = rectify(angleImage, angleQuad, w, h);
    const scored = paired(detectRound(plan), detectRound(angle), w, h, "round");
    const round = [];
    for (const c of scored) {
      const duplicate = round.some((e) => ["plan", "angle"].every((k) => Math.hypot(e[k].x - c[k].x, e[k].y - c[k].y) < Math.max(5, 0.047 * w, 1.8 * Math.max(e[k].r, c[k].r))));
      if (!duplicate) round.push(c);
      if (round.length === 12) break;
    }
    const stripPairs = paired(detectEdges(plan), detectEdges(angle), w, h, "strip");
    for (const s of stripPairs) {
      s.bilateral = stripPairs.some((t) => t !== s && ["angle", "plan"].every((k) => {
        const a = s[k], b = t[k];
        return a.dy > 3 * a.dx && b.dy > 3 * b.dx && Math.abs(a.x - b.x) > w * 0.15 && Math.abs((a.x + b.x) / 2 - w / 2) < w * 0.12 && Math.abs(a.y - b.y) < 0.35 * Math.max(a.dy, b.dy) && Math.min(a.dy, b.dy) > 0.47 * Math.max(a.dy, b.dy);
      }));
    }
    const strips = stripPairs.sort((a, b) => (b.bilateral ? 1.65 : 1) * b.score - (a.bilateral ? 1.65 : 1) * a.score).slice(0, 8);
    return { w, h, plan, angle, candidates: [...round, ...strips].map((c, i) => ({ ...c, id: i + 1 })) };
  }
  function datum(nose, tail, spanA, spanB, lengthMm, widthMm, sideSign = 1) {
    if (!(lengthMm > 0 && widthMm > 0) || ![1, -1].includes(sideSign)) throw Error("Enter positive body dimensions and choose a transverse direction.");
    const l = dist2(nose, tail);
    if (l < 8) throw Error("Bumper center points are too close.");
    const axis = [(tail[0] - nose[0]) / l, (tail[1] - nose[1]) / l], side = [axis[1] * sideSign, -axis[0] * sideSign];
    const widthPx = Math.abs((spanB[0] - spanA[0]) * side[0] + (spanB[1] - spanA[1]) * side[1]);
    if (widthPx < 5) throw Error("Mark the two sides at the measured width.");
    return (p) => {
      const dx = p[0] - nose[0], dy = p[1] - nose[1];
      return { x: (dx * side[0] + dy * side[1]) * widthMm / widthPx, y: (dx * axis[0] + dy * axis[1]) * lengthMm / l };
    };
  }
  function estimateRise(refBase, refTip, refHeight, base, tip) {
    if (!Number.isFinite(refHeight) || refHeight <= 0 || [refBase, refTip, base, tip].some((p) => !Array.isArray(p) || p.length !== 2 || p.some((n) => !Number.isFinite(n)))) return null;
    const vx = refTip[0] - refBase[0], vy = refTip[1] - refBase[1], l = Math.hypot(vx, vy);
    if (l < 5) return null;
    const dx = tip[0] - base[0], dy = tip[1] - base[1], along = (dx * vx + dy * vy) / l;
    if (along < 3 || Math.abs(dx * vy - dy * vx) / l > Math.max(3, 0.28 * along)) return null;
    return refHeight * along / l;
  }
  function relativeTip(planQuad, angleQuad, refPlan, refAngle, refOffset, planPt, anglePt) {
    if (!Number.isFinite(refOffset) || Math.abs(refOffset) < 0.1) return null;
    checkQuad(planQuad);
    checkQuad(angleQuad);
    const mid = (a2, b2) => [(a2[0] + b2[0]) * 0.5, (a2[1] + b2[1]) * 0.5];
    const span = dist2(mid(angleQuad[0], angleQuad[1]), mid(angleQuad[2], angleQuad[3]));
    if (dist2(refAngle, anglePt) > span * 0.38) return null;
    const h = homography(planQuad, angleQuad);
    const residual = (p, q) => {
      const v = project2(h, ...p);
      return [q[0] - v[0], q[1] - v[1]];
    };
    const a = residual(refPlan, refAngle), b = residual(planPt, anglePt), n = Math.hypot(...a);
    if (n < Math.max(5, span * 0.012)) return null;
    const along = (b[0] * a[0] + b[1] * a[1]) / n, off = Math.abs(b[0] * a[1] - b[1] * a[0]) / n;
    if (off > Math.max(2.5, 0.22 * Math.abs(along)) || Math.abs(along) < 3 || Math.abs(along) > 2 * n) return null;
    return refOffset * along / n;
  }
  function anchorTransform(anchors) {
    if (!anchors.length) return (p) => ({ ...p });
    const [a, b] = anchors;
    let cos = 1, sin = 0;
    if (b) {
      const ux = b.photo.x - a.photo.x, uy = b.photo.y - a.photo.y, vx = b.known.x - a.known.x, vy = b.known.y - a.known.y;
      const lp = Math.hypot(ux, uy), lk = Math.hypot(vx, vy);
      if (Math.min(lp, lk) < 2) throw Error("Choose two distinct, separated reference features.");
      if (Math.abs(lp - lk) > Math.max(1.5, lk * 0.08)) throw Error("The anchor spacing disagrees with the scaled photo. Check the landmarks, scale and side direction.");
      cos = (ux * vx + uy * vy) / (lp * lk);
      sin = (ux * vy - uy * vx) / (lp * lk);
    }
    const px = b ? (a.photo.x + b.photo.x) / 2 : a.photo.x, py = b ? (a.photo.y + b.photo.y) / 2 : a.photo.y;
    const kx = b ? (a.known.x + b.known.x) / 2 : a.known.x, ky = b ? (a.known.y + b.known.y) / 2 : a.known.y;
    return (p) => ({ x: kx + cos * (p.x - px) - sin * (p.y - py), y: ky + sin * (p.x - px) + cos * (p.y - py) });
  }
  function primitive(f) {
    if (!["post", "fin", "box"].includes(f.type) || ![f.x, f.y, f.baseZ, f.rise, f.width].every(Number.isFinite) || f.rise <= 0 || f.width <= 0) return null;
    if (f.type !== "post" && !(Number.isFinite(f.length) && f.length > 0)) return null;
    return {
      id: f.id,
      type: f.type === "post" ? "cylinder" : "box",
      center: [f.x, f.y, f.baseZ - f.rise / 2],
      size: [f.width, f.type === "post" ? f.width : f.length, f.rise],
      rotationZ: (f.yaw || 0) * Math.PI / 180
    };
  }
  return { suggestFrame, detect, relativeTip, anchorTransform, datum, estimateRise, primitive, homography, project: project2 };
})();
if (typeof module !== "undefined" && module.exports) module.exports = RC101Underside;
var pair_marks_default = RC101Underside;

// vendor/astra-photoshell-2026-11-14_2116/src/rim-camera.mjs
var dot2 = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
var cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var unit = (a) => a.map((v) => v / Math.hypot(...a));
function cameraFromRim({ xy, uv, rimZ = 0, fx, fy, cx, cy, check }) {
  if (![rimZ, fx, fy, cx, cy].every(Number.isFinite) || fx <= 0 || fy <= 0 || xy?.length !== 4 || uv?.length !== 4 || check?.xyz?.length !== 3 || check?.uv?.length !== 2 || Math.abs(check.xyz[2] - rimZ) < 1) return null;
  const norm = uv.map(([u, v]) => [(u - cx) / fx, (v - cy) / fy]);
  let h;
  try {
    h = pair_marks_default.homography(xy, norm);
  } catch {
    return null;
  }
  const col = (i) => [h[i], h[3 + i], h[6 + i]], a = col(0), b = col(1);
  const na = Math.hypot(...a), nb = Math.hypot(...b);
  if (Math.abs(na - nb) / Math.max(na, nb) > 0.08 || Math.abs(dot2(unit(a), unit(b))) > 0.08) return null;
  const r1 = unit(a), r2 = unit(b.map((v, i) => v - dot2(b, r1) * r1[i])), r3 = cross(r1, r2), t = col(2).map((x, i) => 2 * x / (na + nb) - r3[i] * rimZ);
  const M = [0, 1, 2].map((i) => [r1[i], r2[i], r3[i], t[i]]);
  const P = [...M[0].map((v, i) => fx * v + cx * M[2][i]), ...M[1].map((v, i) => fy * v + cy * M[2][i]), ...M[2]];
  for (const [p, q] of [...xy.map((v, i) => [[...v, rimZ], uv[i]]), [check.xyz, check.uv]]) {
    const v = [...p, 1], depth = dot2(P.slice(8), v);
    if (depth <= 0) return null;
    const err = Math.hypot(dot2(P.slice(0, 4), v) / depth - q[0], dot2(P.slice(4, 8), v) / depth - q[1]);
    if (!(err <= 2.5)) return null;
  }
  return P;
}

// vendor/astra-photoshell-2026-11-14_2116/src/underside-depth.mjs
var dist = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
var median = (a) => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)];
function pixel(P, xyz) {
  const h = [...xyz, 1], p = [0, 1, 2].map((i) => h.reduce((s, v, j) => s + P[4 * i + j] * v, 0));
  return [p[0] / p[2], p[1] / p[2]];
}
function solve3(rows, rhs) {
  const m = [0, 1, 2].map((i) => [0, 1, 2, 3].map((j) => rows.reduce((s, r, k) => s + r[i] * (j === 3 ? rhs[k] : r[j]), 0)));
  for (let j = 0; j < 3; j++) {
    let k = j;
    for (let i = j + 1; i < 3; i++) if (Math.abs(m[i][j]) > Math.abs(m[k][j])) k = i;
    [m[j], m[k]] = [m[k], m[j]];
    const d = m[j][j];
    if (Math.abs(d) < 1e-9) return null;
    for (let i = 0; i < 4; i++) m[j][i] /= d;
    for (let r = 0; r < 3; r++) if (r !== j) {
      const t = m[r][j];
      for (let i = 0; i < 4; i++) m[r][i] -= t * m[j][i];
    }
  }
  return m.map((r) => r[3]);
}
function intersection(cams, points) {
  const rows = [], rhs = [];
  for (const [i, P] of cams.entries()) for (let r = 0; r < 2; r++) {
    const u = points[i][r], row = [0, 1, 2, 3].map((k) => P[4 * r + k] - u * P[8 + k]);
    const norm = Math.hypot(...row.slice(0, 3));
    if (norm < 1e-8) return null;
    rows.push(row.slice(0, 3).map((v) => v / norm));
    rhs.push(-row[3] / norm);
  }
  return solve3(rows, rhs);
}
function triangulate(cams, points, pixelNoise = 1.5) {
  const xyz = intersection(cams, points);
  if (!xyz) return null;
  if (!xyz.every(Number.isFinite)) return null;
  const error = Math.max(...cams.map((P, i) => dist(pixel(P, xyz), points[i])));
  let zDelta = 0;
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) {
    const shifted = points.map((p) => p.slice());
    shifted[i >> 1][i % 2] += s * pixelNoise;
    const q = intersection(cams, shifted);
    if (!q) return null;
    zDelta += Math.pow(q[2] - xyz[2], 2) / 2;
  }
  const uncertainty = Math.sqrt(zDelta);
  if (error > 2.5 || uncertainty > 1.5) return null;
  return { xyz, error, uncertainty, confidence: Math.max(0, 1 - (error / 5 + uncertainty / 4)) };
}
function imageOf(raw, alpha) {
  if (!raw) return null;
  const w = raw.w ?? raw.width, h = raw.h ?? raw.height, d = raw.d ?? raw.data;
  if (!d || !(w >= 2 && h >= 2) || d.length !== 4 * w * h) return null;
  const a = alpha?.a ?? alpha ?? raw.a;
  if (a && a.length !== w * h) return null;
  return { width: w, height: h, data: d, alpha: a };
}
function photoSupports(im, p) {
  const x = Math.round(p[0]), y = Math.round(p[1]), i = y * im.width + x;
  return x >= 0 && x < im.width && y >= 0 && y < im.height && (im.alpha?.[i] ?? im.data[4 * i + 3]) > 64;
}
function luma(im, p) {
  if (!photoSupports(im, p)) return NaN;
  const k = 4 * (Math.round(p[1]) * im.width + Math.round(p[0]));
  return 0.299 * im.data[k] + 0.587 * im.data[k + 1] + 0.114 * im.data[k + 2];
}
function scorePatch(cams, ims, x, y, z) {
  let a = 0, b = 0, aa = 0, bb = 0, ab = 0, n = 0;
  for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) {
    const p = [x + i * 0.55, y + j * 0.55, z], v = luma(ims[0], pixel(cams[0], p)), w = luma(ims[1], pixel(cams[1], p));
    if (!Number.isFinite(v + w)) continue;
    n++;
    a += v;
    b += w;
    aa += v * v;
    bb += w * w;
    ab += v * w;
  }
  if (n < 22) return -1;
  const va = aa - a * a / n, vb = bb - b * b / n;
  if (Math.min(va, vb) < n * 36) return -1;
  return (ab - a * b / n) / Math.sqrt(va * vb);
}
function planeSamples(cams, ims, W, L, H, roofAt) {
  const samples = [], pitch2 = 3, rows = Math.floor(L / pitch2), cols = Math.floor(W / pitch2);
  const grid = /* @__PURE__ */ new Map(), at = (r, c) => r * cols + c;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = (c - (cols - 1) / 2) * pitch2, y = (r + 0.5) * pitch2, hi = roofAt ? Math.min(roofAt(x, y) + 1, H) : H;
    const scores = [];
    for (let z = -6; z <= hi; z += 0.75) scores.push({ z, s: scorePatch(cams, ims, x, y, z) });
    scores.sort((a, b) => b.s - a.s);
    const best = scores[0], runner = scores.find((t) => Math.abs(t.z - best.z) >= 2);
    if (!runner || best.s < 0.83 || best.s - runner.s < 0.12) continue;
    const tri = triangulate(cams, cams.map((P) => pixel(P, [x, y, best.z])));
    if (!tri) continue;
    const rec = { x, y, z: best.z, s: best.s, r, c };
    samples.push(rec);
    grid.set(at(r, c), rec);
  }
  const pads = [], roofHits = samples.filter((p) => roofAt && Math.abs(p.z - roofAt(p.x, p.y)) <= 2).length;
  const occupied = /* @__PURE__ */ new Set();
  for (const seed of samples) {
    const usable = (r, c) => {
      if (r >= rows || c >= cols || occupied.has(at(r, c))) return false;
      const p = grid.get(at(r, c));
      return p && Math.abs(p.z - seed.z) <= 0.8 && roofAt && roofAt(p.x, p.y) - p.z >= 2.5;
    };
    let width = cols - seed.c, best = null;
    for (let r = seed.r; r < rows; r++) {
      let w = 0;
      while (w < width && usable(r, seed.c + w)) w++;
      width = w;
      if (w < 2) break;
      const h = r - seed.r + 1;
      if (h >= 2 && w * h >= 6 && (!best || best.area < w * h)) best = { w, h, area: w * h };
    }
    if (!best) continue;
    const group = [];
    for (let j = 0; j < best.h; j++) for (let i = 0; i < best.w; i++) {
      const k = at(seed.r + j, seed.c + i);
      occupied.add(k);
      group.push(grid.get(k));
    }
    pads.push({
      id: "photo-shelf-" + pads.length,
      x: seed.x + (best.w - 1) * pitch2 / 2,
      y: seed.y + (best.h - 1) * pitch2 / 2,
      width: (best.w - 1) * pitch2,
      length: (best.h - 1) * pitch2,
      bottom: median(group.map((p) => p.z)),
      confidence: median(group.map((p) => p.s)),
      source: "paired horizontal patches",
      sampleCount: group.length
    });
  }
  const cover = samples.length / Math.max(1, rows * cols), flat = occupied.size / Math.max(1, rows * cols);
  const layout = flat > 0.8 ? "predominantly-flat" : pads.length ? "partly-flat" : cover > 0.35 && roofHits / samples.length > 0.75 ? "hollow" : "undetermined";
  return { pads, layout, sampled: samples.length, coverage: cover };
}
function undersideDepth(job, angledAlpha, angledImage) {
  const empty = { features: [], pads: [], proposals: [], confidence: 0, layout: "undetermined", reasons: [] };
  const plan = imageOf(job.images?.under), angle = imageOf(angledImage, angledAlpha);
  if (!plan || !angle) return { ...empty, reasons: ["Straight and angled underside RGB required."] };
  const opts = job.depthReview ?? {}, cams = opts.cameras ?? opts.rimCameras?.map(cameraFromRim);
  const calibrated = Array.isArray(cams) && cams.length === 2 && cams.every((P) => P?.length === 12 && Array.from(P).every(Number.isFinite));
  const pq = opts.planQuad ?? pair_marks_default.suggestFrame(plan), aq = opts.angleQuad ?? pair_marks_default.suggestFrame(angle);
  const { carW: W, carL: L, carH: H } = job.P;
  if (![W, L, H].every((v) => Number.isFinite(v) && v > 0) || Math.ceil(W / 3) * Math.ceil(L / 3) * Math.ceil((H + 6) / 0.75) > 12e4) {
    empty.reasons.push("Dimensions exceed the underside sampling budget.");
    return empty;
  }
  const pairs = empty.proposals;
  if (pq && aq) try {
    const found = pair_marks_default.detect(plan, angle, pq, aq);
    for (const f of found.candidates) {
      const pp = pair_marks_default.project(found.plan.toPhoto, f.plan.x, f.plan.y), ap = pair_marks_default.project(found.angle.toPhoto, f.angle.x, f.angle.y);
      if (!photoSupports(plan, pp) || !photoSupports(angle, ap)) continue;
      const tri = calibrated && !f.ambiguous ? triangulate(cams, [pp, ap]) : null;
      const item = {
        kind: f.kind === "round" ? "round-mark" : "strip",
        plan: pp,
        angle: ap,
        ambiguous: !!f.ambiguous,
        confidence: tri?.confidence ?? 0,
        xyz: tri?.xyz ?? null
      };
      if (job.CQ?.under) {
        const q = job.CQ.under, u = (pp[0] + 0.5) / plan.width, v = 1 - (pp[1] + 0.5) / plan.height;
        item.planXY = [0, 1].map((k) => q[0][k] + u * (q[1][k] - q[0][k]) + v * (q[3][k] - q[0][k]) - (k === 1 ? job.nose : 0));
      }
      pairs.push(item);
    }
  } catch (e) {
    empty.reasons.push(e.message);
  }
  if (!calibrated) {
    empty.reasons.push("Rim outline gives an alignment, but no verified depth scale. Mark a shelf height or supply calibrated poses.");
    return empty;
  }
  const { pads, layout, sampled, coverage } = planeSamples(cams, [plan, angle], W, L, H, job.innerCeiling);
  const features = [];
  for (const mark of opts.labels ?? []) {
    if (!["post", "obstacle", "finPair"].includes(mark.kind)) continue;
    const point = (pts) => Array.isArray(pts) && pts.length === 2 && pts.every((p, i) => Array.isArray(p) && p.length === 2 && photoSupports([plan, angle][i], p)) ? triangulate(cams, pts) : null;
    const tip = point(mark.tip), root = point(mark.root);
    const sizes = mark.kind === "finPair" ? [mark.length, mark.pairWidth, mark.bladeThickness] : [mark.diameter];
    if (!tip || !root || root.xyz[2] <= tip.xyz[2] || dist(root.xyz.slice(0, 2), tip.xyz.slice(0, 2)) > 2 || !sizes.every((d) => Number.isFinite(d) && d > 0) || mark.kind === "finPair" && 2 * mark.bladeThickness >= mark.pairWidth) continue;
    const { tip: unusedTip, root: unusedRoot, ...meta } = mark;
    features.push({ ...meta, x: tip.xyz[0], y: tip.xyz[1], tipZ: tip.xyz[2], rootZ: root.xyz[2], confidence: Math.min(tip.confidence, root.confidence), source: "labelled stereo endpoints" });
  }
  const scores = [...pads, ...features].map((i) => i.confidence);
  return { ...empty, features, pads, layout, sampled, coverage, confidence: scores.length ? Math.min(...scores) : 0 };
}
function measuredFirst(measured = [], estimated = []) {
  const out = measured.map((p) => ({ ...p }));
  for (const p of estimated) {
    const prior = out.find((m) => m.id && m.id === p.id || (m.kind ?? "pad") === (p.kind ?? "pad") && Math.hypot(m.x - p.x, m.y - p.y) < Math.max(2, (m.diameter ?? m.width ?? 2) / 2));
    if (!prior) {
      out.push({ ...p });
      continue;
    }
    if (prior.rootZ == null && p.rootZ != null && Math.abs(prior.tipZ - p.tipZ) <= 1 && p.rootZ > prior.tipZ) prior.rootZ = p.rootZ;
  }
  return out;
}

// vendor/astra-photoshell-2026-11-14_2116/src/stl-fans.mjs
function separateStlFans(p, f) {
  const n = p.length / 3, groups = /* @__PURE__ */ new Map(), key = (i) => p[3 * i] + "," + p[3 * i + 1] + "," + p[3 * i + 2];
  for (let i = 0; i < n; i++) {
    const k = key(i), v = groups.get(k);
    if (v === void 0) groups.set(k, i);
    else if (Array.isArray(v)) v.push(i);
    else groups.set(k, [v, i]);
  }
  const rings = /* @__PURE__ */ new Map();
  for (const v of groups.values()) if (Array.isArray(v)) for (const i of v) rings.set(i, /* @__PURE__ */ new Set());
  if (!rings.size) return { moved: 0, maxShift: 0 };
  for (let k = 0; k < f.length; k += 3) for (let j = 0; j < 3; j++) {
    const ring = rings.get(f[k + j]);
    if (ring) {
      ring.add(f[k + (j + 1) % 3]);
      ring.add(f[k + (j + 2) % 3]);
    }
  }
  const change = [], origin = [0, 0, 0];
  let maxShift = 0;
  for (const [i, ring] of rings) {
    const d = [0, 0, 0];
    for (let j = 0; j < 3; j++) origin[j] = p[3 * i + j];
    for (const k of ring) for (let j = 0; j < 3; j++) d[j] += p[3 * k + j] - origin[j];
    const len = Math.hypot(...d), s = Math.min(0.04 / ring.size, 0.012 / Math.max(1e-12, len));
    change.push([i, ...d.map((v) => v * s)]);
    maxShift = Math.max(maxShift, len * s);
  }
  for (const [i, x, y, z] of change) {
    p[3 * i] += x;
    p[3 * i + 1] += y;
    p[3 * i + 2] += z;
  }
  return { moved: change.length, maxShift };
}

// vendor/astra-photoshell-2026-11-14_2116/src/registered-cards.mjs
function basis(q) {
  if (!Array.isArray(q) || q.length !== 4 || q.some((p) => p.length !== 3 || !p.every(Number.isFinite))) throw Error("Missing final card quad.");
  const sub = (a, b) => a.map((v2, i) => v2 - b[i]), dot3 = (a, b) => a.reduce((s, v2, i) => s + v2 * b[i], 0);
  const u = sub(q[1], q[0]), v = sub(q[3], q[0]), aa = dot3(u, u), ab = dot3(u, v), bb = dot3(v, v), det = aa * bb - ab * ab;
  if (det < 1e-10) throw Error("Degenerate card quad.");
  return { o: q[0], u, v, project: (p) => {
    const d = sub(p, q[0]), a = dot3(d, u), b = dot3(d, v);
    return [(bb * a - ab * b) / det, (aa * b - ab * a) / det];
  } };
}
function canonical(src, quad, key, job, withColor = false) {
  const { w, h, a } = src;
  if (!Number.isInteger(w) || !Number.isInteger(h) || w < 2 || h < 2 || a?.length !== w * h) throw Error("Invalid alpha for " + key);
  const { nose, roofZ, P } = job, L = P.carL, W = P.carW, H = P.carH, b = basis(quad);
  const side = key === "side" || key === "side2", plan = key === "top" || key === "under";
  const stride = 241, rows = 157, alpha = new Uint8Array(stride * rows);
  const d = withColor && src.d?.length === w * h * 4 ? new Uint8Array(stride * rows * 4) : null;
  for (let j = 0; j < rows; j++) for (let i = 0; i < stride; i++) {
    const s = i / (stride - 1), t = j / (rows - 1);
    const p = side ? [0, nose + s * L, roofZ - t * H] : plan ? [(s - 0.5) * W, nose + t * L, b.o[2]] : [(s - 0.5) * W, b.o[1], roofZ - t * H];
    const [u, v] = b.project(p);
    if (u >= -1e-7 && u <= 1 + 1e-7 && v >= -1e-7 && v <= 1 + 1e-7) {
      const x = Math.min(w - 1, Math.max(0, Math.floor(w * u))), y = Math.min(h - 1, Math.max(0, Math.floor(h * (1 - v))));
      const to = j * stride + i, from = y * w + x;
      alpha[to] = a[from];
      if (d) {
        for (let c = 0; c < 3; c++) d[4 * to + c] = src.d[4 * from + c];
        d[4 * to + 3] = a[from];
      }
    }
  }
  return { w: stride, h: rows, a: alpha, d };
}
function fixtureFromCards(job) {
  const { P, CQ, alphas, review } = job;
  if (![P?.carL, P?.carW, P?.carH].every((n) => Number.isFinite(n) && n > 0) || ![job.nose, job.roofZ].every(Number.isFinite)) throw Error("Missing metric box and datum.");
  if (!review?.arches?.sideA || !review.arches.sideB || review.arches.sideA.length !== review.arches.sideB.length) throw Error("Review paired arches, or use two empty arrays.");
  for (const side of ["sideA", "sideB"]) {
    if (!Array.isArray(review.arches[side]) || review.arches[side].some((a) => !Array.isArray(a) || a.length !== 4 || !a.every(Number.isFinite) || a[0] >= a[1] || a[3] <= 0))
      throw Error("Each arch needs start, end, apex and positive exponent.");
  }
  const masks = {};
  const sources = { ...alphas };
  if ("underRim" in review) {
    delete sources.under;
    if (review.underRim) sources.under = review.underRim;
  }
  for (const k of Object.keys(sources)) {
    if (!["side", "side2", "top", "front", "rear", "under"].includes(k)) throw Error("Unknown alpha slot " + k);
    const m = canonical(sources[k], CQ[k], k, job);
    if (k === "under") masks.bottom = m;
    else if (k === "side" || k === "side2") {
      const flank = job.flanks?.[k] ?? (k === "side" ? "right" : "left");
      if (!["right", "left"].includes(flank)) throw Error("Unknown flank");
      const target = flank === "right" ? "sideB" : "sideA";
      if (masks[target]) throw Error("Both side photos are assigned to the same flank.");
      masks[target] = m;
    } else masks[k] = m;
  }
  if (!masks.top || !(masks.sideA || masks.sideB) || !(masks.front || masks.rear)) throw Error("Need top, one side and one end for this reviewed shell.");
  const inferred = [];
  for (const [a, b] of [["front", "rear"], ["rear", "front"], ["sideA", "sideB"], ["sideB", "sideA"]]) {
    if (!masks[a]) {
      masks[a] = masks[b];
      inferred.push(a);
    }
  }
  const { profilesFromMasks } = globalThis.RC101ShellProfiles;
  const safeReview = {
    arches: review.arches,
    rimBaseA: review.rimBaseA ?? [0, 0],
    rimBaseB: review.rimBaseB ?? [0, 0],
    apertures: review.apertures ?? [],
    posts: review.posts ?? [],
    parameters: review.parameters ?? {},
    roofConstraint: review.roofConstraint ?? null,
    features: review.features ?? [],
    pads: review.pads ?? [],
    padTargets: review.padTargets ?? []
  };
  return { ...profilesFromMasks(masks, { length: P.carL, width: P.carW, height: P.carH }, safeReview), inferredProfiles: inferred };
}

// vendor/astra-photoshell-2026-11-14_2116/src/auto-review.mjs
var clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
var quantile = (values, f) => {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.round((sorted.length - 1) * f)];
};
var rounded = (v) => Math.round(100 * v) / 100;
function spans(line, minLength = 1) {
  const out = [];
  let start = -1;
  for (let i = 0; i <= line.length; i++) {
    if (i < line.length && line[i]) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      if (i - start >= minLength) out.push([start, i - 1]);
      start = -1;
    }
  }
  return out;
}
function lowerEdge(mask, height) {
  const z = [];
  for (let x = 0; x < mask.w; x++) {
    let y = mask.h - 1;
    while (y >= 0 && mask.a[y * mask.w + x] < 100) y--;
    z.push(y < 0 ? 0 : (1 - y / (mask.h - 1)) * height);
  }
  return z;
}
function findArch(mask, L, H, axle) {
  const { w, h, a, d } = mask, lo = lowerEdge(mask, H);
  const base = quantile(lo.slice(Math.floor(0.28 * w), Math.ceil(0.72 * w)), 0.18);
  const edge = new Float32Array(w * h), verticalGap = Math.max(1, Math.round(h * 9e-3));
  for (let y = verticalGap; y < h - verticalGap; y++) for (let x = 1; x < w - 1; x++) {
    const p = y * w + x, up = p - verticalGap * w, dn = p + verticalGap * w;
    const silhouette = Math.max(0, (a[up] - a[dn]) / 255);
    let contrast = 0;
    if (d && a[up] > 100) {
      const ci = 4 * up, cj = 4 * dn;
      contrast = Math.hypot(d[ci] - d[cj], d[ci + 1] - d[cj + 1], d[ci + 2] - d[cj + 2]);
    }
    edge[p] = Math.max(silhouette, Math.min(1, contrast / 96) * 0.88);
  }
  const angles = Array.from({ length: 23 }, (_, i) => Math.PI * (0.08 + i * 0.84 / 22));
  const curves = [1.65, 2.15, 2.85].map((e) => ({ e, q: angles.map((t) => [Math.cos(t), Math.sqrt(1 - Math.abs(Math.cos(t)) ** e)]) }));
  const px = 75e-4 * L, left = axle === "front" ? 0.12 : 0.61, right = axle === "front" ? 0.38 : 0.89;
  let best = null;
  for (let center = left * L; center <= right * L; center += px)
    for (let radius = 0.066 * L; radius <= 0.176 * L; radius += 9e-3 * L)
      for (let lift = Math.max(2, 0.037 * L); lift <= Math.min(H * 0.69, L * 0.165); lift += Math.max(0.45, H / 50)) {
        if (center - radius < 0.01 * L || center + radius > 0.99 * L || lift / radius < 0.42 || lift / radius > 1.65) continue;
        for (const { e, q } of curves) {
          let edgeSum = 0, edgeHits = 0, matched = 0, air = 0;
          const thirds = [0, 0, 0];
          for (let n = 0; n < q.length; n++) {
            const [ca, sa] = q[n], x = clamp(Math.round((center + radius * ca) * (w - 1) / L), 1, w - 2);
            const z = base + lift * sa, y = clamp(Math.round((1 - z / H) * (h - 1)), 2, h - 3);
            const p = y * w + x;
            const es = Math.max(edge[p], edge[p - w] * 0.87, edge[p + w] * 0.87, edge[p + 1] * 0.82, edge[p - 1] * 0.82);
            const onBoundary = 1 - clamp(Math.abs(lo[x] - z) / Math.max(0.8, H * 0.055), 0, 1);
            edgeSum += es;
            edgeHits += es > 0.32 ? 1 : 0;
            matched += onBoundary;
            if (es > 0.28 || onBoundary > 0.33) thirds[Math.floor(n * 3 / q.length)]++;
            air += a[Math.min(h - 1, y + Math.max(2, Math.round(lift / H * h * 0.22))) * w + x] < 80 ? 1 : 0;
          }
          const N = q.length, balanced = Math.min(...thirds) / 7;
          const colorScore = 0.58 * edgeSum / N + 0.22 * edgeHits / N + 0.2 * Math.min(1, balanced);
          const score = 0.67 * colorScore + 0.27 * matched / N + 0.06 * air / N;
          if (!best || score > best.score) best = { center, radius, lift, base, e, score, edgeHits: edgeHits / N, match: matched / N, balanced, air: air / N };
        }
      }
  if (!best) return null;
  const b = best;
  const foot = (y) => quantile(lo.slice(Math.max(0, Math.round(w * y / L) - 3), Math.min(w, Math.round(w * y / L) + 4)), 0.4);
  const floatingLip = Math.max(foot(b.center - b.radius - 0.016 * L), foot(b.center + b.radius + 0.016 * L)) - base > 0.55 * b.lift;
  const conf = clamp(b.score + 0.1 * b.match - 0.27 * floatingLip, 0, 1);
  return {
    tuple: [b.center - b.radius, b.center + b.radius, b.base + b.lift, b.e].map(rounded),
    confidence: rounded(conf),
    evidence: { bothFeet: !floatingLip, edge: rounded(b.edgeHits), silhouette: rounded(b.match), visibleAir: rounded(b.air), balanced: rounded(b.balanced) },
    base: rounded(base)
  };
}
function archPairs(sides, L, H, items) {
  const result = { sideA: [], sideB: [] };
  for (const axle of ["front", "rear"]) {
    const picks = Object.fromEntries(Object.entries(sides).map(([s, m]) => [s, findArch(m, L, H, axle)]));
    const A = picks.sideA, B = picks.sideB;
    const aligned = A && B && Math.abs((A.tuple[0] + A.tuple[1] - B.tuple[0] - B.tuple[1]) / 2) < 0.085 * L && Math.abs(A.tuple[2] - B.tuple[2]) < Math.max(2, H * 0.16);
    const accepted = {};
    for (const k of ["sideA", "sideB"]) {
      const p = picks[k];
      if (!p) continue;
      const reliable = p.evidence.bothFeet && (p.confidence >= 0.68 || aligned && p.confidence >= 0.42 && p.evidence.edge >= 0.57 && p.evidence.balanced >= 0.57);
      if (reliable) accepted[k] = p;
    }
    if (accepted.sideA && accepted.sideB) {
      const high = A.confidence >= B.confidence ? "sideA" : "sideB", low = high === "sideA" ? "sideB" : "sideA";
      const hi = accepted[high], weaker = accepted[low];
      if (hi.confidence - weaker.confidence > 0.15 && Math.abs(hi.tuple[2] - weaker.tuple[2]) > Math.max(2, 0.25 * hi.tuple[2])) delete accepted[low];
    }
    if (!Object.keys(accepted).length) {
      items.push({ kind: "arch", axle, status: "check", confidence: Math.max(A?.confidence ?? 0, B?.confidence ?? 0), candidates: picks, reason: "Neither flank resolves a supported opening." });
      continue;
    }
    for (const k of ["sideA", "sideB"]) {
      const own = accepted[k], op = accepted[k === "sideA" ? "sideB" : "sideA"];
      const candidate = own ?? op;
      result[k].push(candidate.tuple.slice());
      items.push({
        kind: "arch",
        axle,
        flank: k,
        tuple: candidate.tuple,
        confidence: own ? candidate.confidence : rounded(0.55 * candidate.confidence),
        status: own ? "applied" : "inferred",
        evidence: candidate.evidence
      });
    }
  }
  return result;
}
function rimBase(mask, arches, L, H) {
  const z = lowerEdge(mask, H), n = z.length;
  const trace = Array.from({ length: 81 }, (_, i) => {
    const y = i * L / 80, x = clamp(Math.round(y / L * (n - 1)), 3, n - 4);
    return quantile(z.slice(x - 3, x + 4), 0.25);
  });
  for (const [a, b] of arches) {
    const l = clamp(Math.floor(a / L * 80) - 1, 0, 79), r = clamp(Math.ceil(b / L * 80) + 1, 1, 80);
    for (let i = l + 1; i < r; i++) trace[i] = trace[l] + (trace[r] - trace[l]) * (i - l) / (r - l);
  }
  return trace.map(rounded);
}
function hue(rgb, i) {
  const r = rgb[i], g = rgb[i + 1], b = rgb[i + 2], v = Math.max(r, g, b), m = Math.min(r, g, b), delta = v - m;
  if (delta < 27 || v < 48 || delta / (v || 1) < 0.24) return -1;
  let u = v === r ? (g - b) / delta : v === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  return (Math.round(u * 3) + 18) % 18;
}
function ornaments(top, ends, sides, items) {
  const groupsAt = (m2, level) => {
    const row = Math.round((1 - level) * (m2.h - 1));
    return spans(m2.a.slice(row * m2.w, (row + 1) * m2.w).map((v) => v > 100 ? 1 : 0), 3);
  };
  const candidates = ends.map((m2) => {
    const groups2 = groupsAt(m2, 0.84);
    const widths = groups2.map(([a, b]) => (b - a + 1) / m2.w);
    return { m: m2, groups: groups2, split: groups2.length >= 2 && widths.reduce((a, b) => a + b, 0) < 0.6 && Math.max(...widths) < 0.36 };
  });
  const split = candidates.filter((c) => c.split).sort((a, b) => b.groups.length - a.groups.length);
  if (!split.length) {
    if (candidates.some(({ m: m2, groups: groups2 }) => groups2.length === 1 && (groups2[0][1] - groups2[0][0]) / m2.w < 0.14))
      items.push({ kind: "ornament", status: "check", confidence: 0.3, action: "inspect-top-and-end", reason: "A narrow tip is visible in one end. Its plan position is uncertain." });
    return null;
  }
  const { m, groups } = split[0], base = 0.59;
  const cap = { baseFraction: base, lobes: [], confidence: 0 };
  const flanks = Object.values(sides);
  for (const [left, right] of groups) {
    const center = (left + right) / 2 / (m.w - 1), half = (right - left + 1) / 2 / m.w;
    const hues = new Uint32Array(18);
    if (m.d) for (let y = 0; y < 0.23 * m.h; y++) for (let x = left; x <= right; x++) {
      const i = y * m.w + x;
      if (m.a[i] > 120) {
        const h = hue(m.d, 4 * i);
        if (h >= 0) hues[h]++;
      }
    }
    const most = Math.max(...hues);
    const match = (d, i) => {
      const h = d ? hue(d, 4 * i) : -1;
      return h >= 0 && most > 0 && hues[h] >= most * 0.32;
    };
    const edge = flanks.map((s) => {
      const line = [], bottoms = [];
      for (let x = 0; x < s.w; x++) {
        let topRow = 0;
        while (topRow < s.h && s.a[topRow * s.w + x] < 100) topRow++;
        let height = base, low = base;
        for (let y = topRow; y < Math.min(s.h * 0.41, topRow + 0.1 * s.h); y++) {
          const i = y * s.w + x;
          if (s.a[i] > 100 && match(s.d, i)) {
            height = 1 - y / (s.h - 1);
            let last = y, gaps = 0;
            for (let k = y + 1; k < s.h * (1 - base + 0.06); k++) {
              const n = k * s.w + x;
              if (s.a[n] > 100 && match(s.d, n)) {
                last = k;
                gaps = 0;
              } else if (++gaps > 2) break;
            }
            low = 1 - last / (s.h - 1);
            break;
          }
        }
        line.push(height);
        bottoms.push(low);
      }
      return { line, bottoms };
    });
    const trace = [], bottom = [], active = [], lateral = [];
    for (let j = 0; j < top.h; j++) {
      const k = Math.round(j * (flanks[0].w - 1) / (top.h - 1));
      const best = edge.reduce((a, b) => a.line[k] >= b.line[k] ? a : b);
      const upper = best.line[k];
      bottom.push(best.bottoms[k]);
      let hits = 0, sum = 0;
      for (let x = Math.max(0, Math.floor((center - half - 0.065) * top.w)); x < Math.min(top.w, (center + half + 0.065) * top.w); x++) {
        const i = j * top.w + x;
        if (top.a[i] > 100 && match(top.d, i)) {
          hits++;
          sum += x / (top.w - 1);
        }
      }
      const seen = hits >= Math.max(2, half * top.w * 0.12) && upper > base + 0.055;
      active.push(seen);
      lateral.push(seen ? sum / hits : center);
      trace.push(seen ? upper : base);
    }
    for (const [a, b] of spans(active.map((v) => !v))) if (a > 0 && b + 1 < active.length && b - a < 0.045 * top.h) {
      for (let j = a; j <= b; j++) {
        active[j] = true;
        trace[j] = Math.min(trace[a - 1], trace[b + 1]);
      }
    }
    const runs = spans(active, Math.max(3, Math.round(0.04 * top.h)));
    for (const [a, b] of runs) {
      if (Math.max(...trace.slice(a, b + 1)) < 0.77) continue;
      const centers = lateral.slice(a, b + 1);
      const h = trace.slice(a, b + 1), low = bottom.slice(a, b + 1), third = Math.max(2, Math.round(h.length / 3));
      const tipAtFront = quantile(h.slice(0, third), 0.7) >= quantile(h.slice(-third), 0.7);
      const tipZ = quantile(h, 0.9), footZ = quantile(low, 0.2);
      cap.lobes.push({
        kind: "spike",
        x: (2 * center + quantile(centers, 0.5)) / 3,
        radius: Math.min(0.2, half * 1.35),
        y0: a / (top.h - 1),
        y1: b / (top.h - 1),
        tipAtFront,
        tipZ,
        footZ
      });
    }
  }
  const ridge = [], ridgeActive = [];
  for (let j = 0; j < top.h; j++) {
    const y = j / (top.h - 1);
    const high = [];
    for (const side of flanks) {
      const x = Math.round(y * (side.w - 1));
      let r = 0;
      while (r < side.h && side.a[r * side.w + x] < 110) r++;
      const hgt = 1 - r / (side.h - 1), i = Math.min(side.h - 1, r + 2) * side.w + x;
      if (side.d && hgt > base + 0.025) {
        const h = hue(side.d, 4 * i);
        if (h >= 0) high.push({ h, hgt });
      }
    }
    const ok = high.filter(({ h }) => {
      let overlap = 0;
      for (let x = Math.round(0.43 * top.w); top.d && x <= 0.57 * top.w; x++) {
        const i = j * top.w + x, v = hue(top.d, 4 * i);
        if (top.a[i] > 110 && v >= 0 && Math.min(Math.abs(v - h), 18 - Math.abs(v - h)) <= 1) overlap++;
      }
      return overlap > top.w * 0.024;
    });
    const covered = cap.lobes.some((l) => Math.abs(l.x - 0.5) < 0.18 && y >= l.y0 - 0.012 && y <= l.y1 + 0.012);
    ridgeActive.push(ok.length > 0 && !covered);
    ridge.push(ok.length ? Math.min(0.89, Math.max(...ok.map((o) => o.hgt))) : base);
  }
  for (const [a, b] of spans(ridgeActive, Math.max(4, Math.round(0.05 * top.h)))) {
    const heights = ridge.slice(a, b + 1).map((v, i, arr) => quantile(arr.slice(Math.max(0, i - 2), Math.min(arr.length, i + 3)), 0.5));
    cap.lobes.push({ kind: "ridge", x: 0.5, radius: 0.105, y0: a / (top.h - 1), y1: b / (top.h - 1), heights, bottoms: heights.map(() => base - 0.04) });
  }
  const centerBands = groups.map(([a, b]) => [rounded(a / (m.w - 1)), rounded(b / (m.w - 1))]);
  const confidence = rounded(Math.min(0.82, 0.35 + 0.1 * split.length + 0.08 * Math.min(groups.length, cap.lobes.length)));
  const hasLocation = cap.lobes.length > 0;
  items.push({
    kind: "ornament",
    status: "check",
    confidence,
    detectedEndLobes: groups.length,
    localizedLobes: cap.lobes.length,
    endBands: centerBands,
    action: hasLocation ? "confirm-or-remove-cap" : "inspect-top-and-end",
    reason: "Confirm narrow features using the top and angled photos. Side silhouettes can hide the bases and overhangs."
  });
  cap.confidence = confidence;
  return hasLocation ? cap : null;
}
function separateBackdrop(raw) {
  const { w, h, d } = raw;
  if (!d || d.length !== 4 * w * h) return null;
  const border = [];
  for (let y = 0; y < h; y += Math.max(1, Math.floor(h / 55))) for (const x of [0, w - 1]) border.push(4 * (y * w + x));
  for (let x = 0; x < w; x += Math.max(1, Math.floor(w / 55))) for (const y of [0, h - 1]) border.push(4 * (y * w + x));
  const median2 = [0, 1, 2].map((k) => quantile(border.map((i) => d[i + k]), 0.5));
  const distance = (i) => Math.hypot(...median2.map((v, k) => v - d[i + k]));
  const spread = quantile(border.map(distance), 0.8);
  if (spread > 76) return null;
  const cut = Math.max(30, spread * 1.8 + 12), a = new Uint8Array(w * h);
  for (let i = 0; i < a.length; i++) if (distance(4 * i) > cut) a[i] = 255;
  return { ...raw, a };
}
function rimFromCard(raw, quad, top, job, items) {
  if (!raw || !quad) {
    items.push({ kind: "underRim", status: "check", confidence: 0, reason: "Straight underside missing." });
    return null;
  }
  const { w, h } = raw;
  let a = raw.a, source = "alpha";
  if (!a || a.length !== w * h) throw Error("Invalid underside alpha.");
  let fg = 0;
  for (const v of a) if (v > 100) fg++;
  let fraction = fg / a.length;
  if (fraction > 0.985) {
    const extracted = separateBackdrop(raw);
    if (extracted) {
      raw = extracted;
      a = raw.a;
      source = "border-colour";
      fg = 0;
      for (const v of a) if (v > 100) fg++;
      fraction = fg / a.length;
    }
  }
  if (fraction > 0.985 || fraction < 0.09) {
    items.push({ kind: "underRim", status: "check", confidence: 0.1, reason: "Underside cutout is opaque or mostly empty." });
    return null;
  }
  const c = canonical(raw, quad, "under", job);
  let valid = 0, similar = 0;
  for (let y = 2; y < c.h - 2; y++) {
    const span = (im) => {
      const xs = [];
      for (let x = 0; x < im.w; x++) if (im.a[y * im.w + x] > 100) xs.push(x);
      return xs.length >= 4 ? [xs[0], xs.at(-1)] : null;
    };
    const u = span(c), t = span(top);
    if (!u || !t) continue;
    valid++;
    if (Math.abs((u[1] + u[0] - t[1] - t[0]) / (2 * c.w)) < 0.16 && Math.abs((u[1] - u[0] - t[1] + t[0]) / c.w) < 0.33) similar++;
  }
  const agreement = similar / Math.max(1, valid), coverage = valid / (c.h - 4);
  const confidence = rounded(coverage * agreement);
  if (coverage < 0.65 || agreement < 0.68) {
    items.push({ kind: "underRim", status: "check", confidence, reason: "Underside footprint disagrees with the registered plan." });
    return null;
  }
  const out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const runs = spans(a.subarray(y * w, (y + 1) * w).map((v) => v > 100 ? 1 : 0), Math.max(2, Math.round(9e-3 * w)));
    if (runs.length) out.fill(255, y * w + runs[0][0], y * w + runs.at(-1)[1] + 1);
  }
  items.push({ kind: "underRim", status: "applied", source, confidence, agreement: rounded(agreement), coverage: rounded(coverage) });
  return { w, h, a: out };
}
function autoReview(job) {
  const { P, CQ, alphas } = job;
  if (!P || ![P.carL, P.carW, P.carH].every((v) => Number.isFinite(v) && v > 0)) throw Error("Missing positive shell dimensions.");
  const items = [], sides = {}, ends = [];
  const get = (k) => job.images?.[k] ?? alphas[k];
  for (const k of ["side", "side2", "front", "rear"]) {
    const raw = get(k);
    if (!raw) continue;
    const m = canonical(raw, CQ[k], k, job, true);
    if (k === "front" || k === "rear") ends.push(m);
    else {
      const flank = job.flanks?.[k] ?? (k === "side" ? "right" : "left");
      if (!["left", "right"].includes(flank)) throw Error("Invalid flank.");
      const key = flank === "right" ? "sideB" : "sideA";
      if (sides[key]) throw Error("Duplicate flank.");
      sides[key] = m;
    }
  }
  if (!get("top") || !Object.keys(sides).length || !ends.length) throw Error("Need top, one side and one end.");
  const top = canonical(get("top"), CQ.top, "top", job, true), arches = archPairs(sides, P.carL, P.carH, items);
  const roofConstraint = ornaments(top, ends, sides, items);
  const underRim = rimFromCard(get("under"), CQ.under, top, job, items);
  const rimBaseA = rimBase(sides.sideA ?? sides.sideB, arches.sideA, P.carL, P.carH);
  const rimBaseB = rimBase(sides.sideB ?? sides.sideA, arches.sideB, P.carL, P.carH);
  return { arches, rimBaseA, rimBaseB, roofConstraint, underRim, items, parameters: { style: "smooth", wall: 1.1, photoFairing: true, ...job.review?.parameters } };
}

// vendor/astra-photoshell-2026-11-14_2116/src/mesh-core.mjs
function reconstruct(api, job) {
  if (Boolean(job.cards) === Boolean(job.fixture)) throw Error("Supply one reviewed fixture or one set of registered cards.");
  let cards = job.cards, reviewSummary;
  if (cards && job.auto) {
    const proposal = autoReview(cards);
    const manual = job.overrides ?? {};
    const review = { ...cards.review, ...proposal, ...manual, parameters: { ...proposal.parameters, ...manual.parameters } };
    let depth;
    if (cards.images?.underAngle) {
      const angle = cards.images.underAngle;
      const preliminary = fixtureFromCards({ ...cards, review });
      const surface = globalThis.RC101PhotoShell.makeField(preliminary);
      depth = undersideDepth({ ...cards, innerCeiling: (x, y) => surface.upper(x, y) - preliminary.parameters.wall * surface.column(x, y).topSlope }, angle.a, angle);
      if (!Object.hasOwn(manual, "features")) review.features = measuredFirst(review.features, depth.features);
      if (!Object.hasOwn(manual, "pads")) review.pads = measuredFirst(review.pads, depth.pads);
    }
    const alphas = { ...cards.alphas };
    delete alphas.under;
    if (review.underRim) alphas.under = review.underRim;
    cards = { ...cards, alphas, review };
    reviewSummary = { depth, items: proposal.items, arches: review.arches, ornament: !!review.roofConstraint, underRim: !!review.underRim };
  }
  const fixture = job.fixture ?? fixtureFromCards(cards);
  const reviewed = Array.isArray(fixture.dimensions);
  const [length, width, height] = reviewed ? fixture.dimensions : [fixture.body.length, fixture.body.width, fixture.body.height];
  const step = job.step ?? 0.4, wall = reviewed ? fixture.wall : fixture.parameters.wall;
  if (![length, width, height, wall, step].every((v) => Number.isFinite(v) && v > 0) || step < 0.18 || step > wall / 2.2)
    throw Error("Invalid dimensions or sampling step for the wall thickness.");
  const openCavity = !reviewed && (job.openCavity ?? Boolean(job.cards && job.auto));
  const model = reviewed ? globalThis.RC101ReviewedVehicle.makeVehicle(fixture) : globalThis.RC101PhotoShell.makeField(fixture, { archShoulder: openCavity });
  const extra = reviewed ? [] : [...fixture.features ?? []];
  const pads = reviewed ? [] : fixture.pads ?? [];
  const mountNotes = [];
  for (const f of extra) {
    if (!openCavity || f.rootZ != null) continue;
    const halfW = (f.pairWidth ?? f.diameter) / 2, halfL = (f.length ?? f.diameter) / 2;
    const shelf = pads.filter((p) => p.bottom >= f.tipZ && Math.abs(f.x - p.x) + halfW <= p.width / 2 && Math.abs(f.y - p.y) + halfL <= p.length / 2).sort((a, b) => a.bottom - b.bottom)[0];
    if (shelf) {
      const root = shelf.bottom + Math.min(0.3, (shelf.thickness ?? wall) / 2);
      const i = extra.indexOf(f);
      extra[i] = { ...f, rootZ: root, rootSource: "first supporting shelf", supportId: shelf.id };
    }
  }
  const features = reviewed ? fixture.features : [...model.posts, ...extra];
  const tips = features.map((p) => p.tipZ ?? p.baseZ - p.rise);
  for (const f of extra) {
    const dims = f.kind === "finPair" ? [f.length, f.pairWidth, f.bladeThickness] : [f.diameter];
    if (!["post", "obstacle", "finPair"].includes(f.kind) || ![f.x, f.y, f.tipZ].every(Number.isFinite) || dims.some((v) => !Number.isFinite(v) || v <= 0) || f.kind === "finPair" && 2 * f.bladeThickness >= f.pairWidth || f.rootZ != null && (!Number.isFinite(f.rootZ) || f.rootZ <= f.tipZ) || f.usableGrip != null && (!Number.isFinite(f.usableGrip) || f.usableGrip <= 0)) throw Error("Invalid reviewed feature: " + f.id);
  }
  for (const p of pads) if (![p.x, p.y, p.bottom, p.width, p.length].every(Number.isFinite) || p.width <= 0 || p.length <= 0) throw Error("Invalid shelf: " + p.id);
  const minZ = Math.min(0, ...tips, ...(fixture.pads ?? []).map((p) => p.bottom));
  const bounds = { min: [-width / 2 - 2, -2, minZ - 2], max: [width / 2 + 2, length + 2, height + 2] };
  const gridCells = bounds.min.reduce((n, v, i) => n * Math.ceil((bounds.max[i] - v) / step), 1);
  const budget = job.maxCells ?? 4e6;
  if (!Number.isSafeInteger(budget) || budget < 1 || !Number.isSafeInteger(gridCells) || gridCells > budget) throw Error("Preview exceeds the requested grid budget. Increase step or review dimensions.");
  const now = () => performance.now(), start = now();
  const innerRoof = openCavity ? makeOpenCavity(model, fixture.body, wall, step) : null;
  for (const pad of pads) if (pad.thickness !== void 0 && (!Number.isFinite(pad.thickness) || pad.thickness <= 0)) throw Error("Invalid shelf thickness.");
  const rows = /* @__PURE__ */ new Map();
  let stored = 0;
  const sample = ([x, y, z]) => {
    let row = rows.get(y), c = row?.get(x);
    if (!c) {
      c = model.column(x, y);
      if (innerRoof) {
        c.innerRoof = innerRoof(x, y);
        c.mountRoof = model.connectedRoof(x, y, c.top, c.ornaments);
      }
      if (stored < 9e4) {
        if (!row) {
          row = /* @__PURE__ */ new Map();
          rows.set(y, row);
        }
        row.set(x, c);
        stored++;
      }
    }
    if (reviewed) return model.sample(c, z);
    let value = model.full(x, y, z, c);
    for (const f of extra) {
      const dx = Math.abs(x - f.x), dy = Math.abs(y - f.y);
      const foot = f.kind === "finPair" ? Math.min(f.length / 2 - dy, f.bladeThickness / 2 - Math.abs(dx - (f.pairWidth - f.bladeThickness) / 2)) : f.diameter / 2 - Math.hypot(dx, dy);
      value = Math.max(value, Math.min(foot, z - f.tipZ, (f.rootZ ?? (c.mountRoof ?? c.top) - 0.12) - z, (c.mountRoof ?? c.top) - 0.12 - z));
    }
    for (const p of pads) {
      const padValue = openCavity ? shelfField(p, x, y, z, c, wall) : Math.min(p.width / 2 - Math.abs(x - p.x), p.length / 2 - Math.abs(y - p.y), z - p.bottom, c.top - 0.12 - z);
      value = Math.max(value, padValue);
    }
    return value;
  };
  const raw = api.Manifold.levelSet(sample, bounds, step, openCavity ? 73e-5 : 0);
  let solid = raw;
  const fragments = [];
  if (openCavity) {
    const pieces = raw.decompose();
    try {
      const ranked = pieces.map((m) => ({ m, vol: m.volume(), box: m.boundingBox() })).sort((a, b) => b.vol - a.vol);
      const retained = ranked.filter((part, i) => {
        if (i === 0 || part.vol > Math.min(0.35 * wall ** 3, 0.5)) return true;
        const { min, max } = part.box;
        const covers = (x, y, rx, ry) => x + rx >= min[0] && x - rx <= max[0] && y + ry >= min[1] && y - ry <= max[1];
        if (features.some((f) => covers(f.x, f.y, (f.pairWidth ?? f.diameter ?? f.od) / 2, (f.length ?? f.diameter ?? f.od) / 2)) || pads.some((p) => covers(p.x, p.y, p.width / 2, p.length / 2))) return true;
        fragments.push({ volume: part.vol, bounds: part.box });
        return false;
      });
      solid = fragments.length ? api.Manifold.compose(retained.map((p) => p.m)) : raw;
      if (retained.length > 1) mountNotes.push("Mesh has " + retained.length + " separate solids. Check feature bases before printing.");
    } finally {
      for (const m of pieces) m.delete();
    }
  }
  try {
    if (solid.isEmpty() || solid.status() !== "NoError") throw Error("Manifold returned an empty or invalid shell.");
    const mesh = solid.getMesh(), vp = mesh.vertProperties;
    const positions = new Float32Array(vp.length / mesh.numProp * 3);
    if (mesh.numProp === 3) positions.set(vp);
    else for (let i = 0; i < positions.length / 3; i++) positions.set(vp.subarray(i * mesh.numProp, i * mesh.numProp + 3), 3 * i);
    const indices = new Uint32Array(mesh.triVerts);
    const stlFans = openCavity ? separateStlFans(positions, indices) : null;
    const bb = solid.boundingBox(), volume = solid.volume();
    if (!Number.isFinite(volume) || volume <= 0) throw Error("Non-positive shell volume.");
    return {
      positions,
      indices,
      features,
      reviewSummary,
      padTargets: fixture.padTargets ?? [],
      inferredProfiles: fixture.inferredProfiles ?? [],
      unresolved: reviewed ? [] : (fixture.posts ?? []).filter((p) => !features.some((f) => p.id === f.id)),
      roofLocal: reviewed ? fixture.outerRoofZ ?? height : height,
      stats: {
        openCavity,
        stlFans,
        discardedTinyIslands: fragments,
        mountNotes,
        bounds: bb,
        volume,
        triangles: indices.length / 3,
        gridCells,
        cachedColumns: stored,
        meshBytes: positions.byteLength + indices.byteLength,
        meshMs: now() - start,
        step
      }
    };
  } finally {
    if (solid !== raw) raw.delete();
    solid.delete();
    rows.clear();
  }
}

// vendor/astra-photoshell-2026-11-14_2116/src/silhouette-check.mjs
var pitch = 0.1;
var directions = [[1, 0, 0], [0, -1, 0], [0, 0, 1], [1, -0.62, 0.48], [-0.8, 0.68, 0.52]];
var unit2 = (a) => {
  const len = Math.hypot(...a);
  return a.map((n) => n / len);
};
var cross2 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function project(vertices, direction) {
  const view = unit2(direction), right = unit2(cross2(view[2] === 1 ? [0, 1, 0] : [0, 0, 1], view)), up = cross2(view, right);
  const xy = new Float32Array(vertices.length / 3 * 2);
  let left = Infinity, bottom = Infinity, rightEdge = -Infinity, top = -Infinity;
  for (let i = 0, j = 0; i < vertices.length; i += 3, j += 2) {
    const x = vertices[i], y = vertices[i + 1], z = vertices[i + 2];
    const u = (x * right[0] + y * right[1] + z * right[2]) / pitch, v = (x * up[0] + y * up[1] + z * up[2]) / pitch;
    xy[j] = u;
    xy[j + 1] = v;
    left = Math.min(left, u);
    rightEdge = Math.max(rightEdge, u);
    bottom = Math.min(bottom, v);
    top = Math.max(top, v);
  }
  return { xy, left, bottom, rightEdge, top };
}
function render({ xy }, indices, w, h, ox, oy) {
  const mask = new Uint8Array(w * h);
  for (let i = 0; i < xy.length; i += 2) {
    xy[i] -= ox;
    xy[i + 1] -= oy;
  }
  for (let i = 0; i < indices.length; i += 3) {
    let a = 2 * indices[i], b = 2 * indices[i + 1], c = 2 * indices[i + 2];
    if (xy[a + 1] > xy[b + 1]) [a, b] = [b, a];
    if (xy[b + 1] > xy[c + 1]) [b, c] = [c, b];
    if (xy[a + 1] > xy[b + 1]) [a, b] = [b, a];
    const y0 = xy[a + 1], y1 = xy[b + 1], y2 = xy[c + 1];
    if (y2 - y0 < 1e-7) continue;
    const s = (xy[c] - xy[a]) / (y2 - y0);
    const first = Math.ceil(y0 - 0.5), last = Math.ceil(y2 - 0.5);
    for (let y = first; y < last; y++) {
      const v = y + 0.5, lo = v < y1 ? a : b, hi = v < y1 ? b : c;
      const left = xy[a] + s * (v - y0), right = xy[lo] + (xy[hi] - xy[lo]) * (v - xy[lo + 1]) / (xy[hi + 1] - xy[lo + 1]);
      const x0 = Math.ceil(Math.min(left, right) - 0.5), x1 = Math.ceil(Math.max(left, right) - 0.5);
      if (x0 < x1) mask.fill(1, y * w + x0, y * w + x1);
    }
  }
  return mask;
}
function boundary(mask, w) {
  const edge = new Uint8Array(mask.length);
  for (let i = w; i < mask.length - w; i++) {
    if (mask[i] && !(mask[i - 1] && mask[i + 1] && mask[i - w] && mask[i + w])) edge[i] = 1;
  }
  return edge;
}
function withinOnePixel(a, b, w) {
  for (let i = 0; i < a.length; i++) {
    if (a[i] && !b[i] && !b[i - 1] && !b[i + 1] && !b[i - w] && !b[i + w] && !b[i - w - 1] && !b[i - w + 1] && !b[i + w - 1] && !b[i + w + 1]) return false;
  }
  return true;
}
function silhouettesMatch(vertices, indices, compact, faces) {
  for (const direction of directions) {
    const a = project(vertices, direction), b = project(compact, direction);
    const ox = Math.floor(Math.min(a.left, b.left)) - 3, oy = Math.floor(Math.min(a.bottom, b.bottom)) - 3;
    const w = Math.ceil(Math.max(a.rightEdge, b.rightEdge)) - ox + 4, h = Math.ceil(Math.max(a.top, b.top)) - oy + 4;
    if (w * h > 25e5) return false;
    const edgeA = boundary(render(a, indices, w, h, ox, oy), w), edgeB = boundary(render(b, faces, w, h, ox, oy), w);
    if (!withinOnePixel(edgeA, edgeB, w) || !withinOnePixel(edgeB, edgeA, w)) return false;
  }
  return true;
}

// vendor/astra-photoshell-2026-11-14_2116/src/phone-mesh.mjs
async function phoneMesh(positions, indices, options = {}) {
  const target = options.targetTriangles ?? 245e3;
  const tolerance = options.toleranceMm ?? 0.1;
  if (!Number.isSafeInteger(target) || target < 4 || !Number.isFinite(tolerance) || tolerance <= 0 || tolerance > 0.2) {
    throw Error("Invalid phone mesh budget.");
  }
  const initial = indices.length / 3;
  const stats = {
    sourceTriangles: initial,
    targetTriangles: target,
    toleranceMm: tolerance,
    estimatedErrorMm: 0,
    silhouetteCheck: "identical",
    met: initial <= target
  };
  if (stats.met) return { positions, indices, stats };
  const { MeshoptSimplifier: MeshoptSimplifier2 } = await Promise.resolve().then(() => (init_meshopt_simplifier(), meshopt_simplifier_exports));
  if (!MeshoptSimplifier2.supported) throw Error("The phone mesh option requires WebAssembly.");
  await MeshoptSimplifier2.ready;
  const [faces, error] = MeshoptSimplifier2.simplify(
    indices,
    positions,
    3,
    3 * target,
    tolerance,
    ["ErrorAbsolute", "LockBorder"]
  );
  if (!faces.length || !Number.isFinite(error) || error > tolerance) {
    return { positions, indices, stats };
  }
  const [remap, count] = MeshoptSimplifier2.compactMesh(faces);
  const verts = new Float32Array(3 * count);
  for (let old = 0; old < remap.length; old++) {
    const at = remap[old];
    if (at < count) verts.set(positions.subarray(3 * old, 3 * old + 3), 3 * at);
  }
  if (!silhouettesMatch(positions, indices, verts, faces)) {
    stats.silhouetteCheck = "dense-fallback";
    return { positions, indices, stats };
  }
  stats.silhouetteCheck = "five-views-passed";
  stats.estimatedErrorMm = error;
  stats.met = faces.length / 3 <= target;
  return { positions: verts, indices: faces, stats };
}

// vendor/astra-photoshell-2026-11-14_2116/src/photo-shell.worker.mjs
var wasmLoader;
var wasmURL;
self.onmessage = async ({ data }) => {
  const { id, job, manifoldURL } = data;
  try {
    if (!wasmLoader || wasmURL !== manifoldURL) {
      wasmURL = manifoldURL;
      wasmLoader = import(manifoldURL).then(async ({ default: init }) => {
        const api = await init();
        api.setup();
        return api;
      });
    }
    const out = reconstruct(await wasmLoader, job);
    if (job.phone) {
      const start = performance.now();
      const reduced = await phoneMesh(out.positions, out.indices, job.phone === true ? {} : job.phone);
      out.positions = reduced.positions;
      out.indices = reduced.indices;
      out.stats.budget = reduced.stats;
      out.stats.triangles = out.indices.length / 3;
      out.stats.meshBytes = out.positions.byteLength + out.indices.byteLength;
      out.stats.simplifyMs = performance.now() - start;
    }
    const transfer = [out.positions.buffer, out.indices.buffer];
    if (job.paint && job.cards) {
      const paint = paintShell(out, job.cards);
      out.colors = paint.colors;
      out.stats.paint = { coverage: paint.coverage, perView: paint.perView };
      transfer.push(out.colors.buffer);
    }
    self.postMessage({ id, ok: true, ...out }, transfer);
  } catch (e) {
    wasmLoader = null;
    self.postMessage({ id, ok: false, error: e?.message ?? String(e) });
  }
};
