"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputDevice = exports.deviceIdMap = void 0;
const UE = require("ue");
Platform_1 = require("../Platform/Platform");
LauncherLog_1 = require("../Util/LauncherLog");
dualSenseWirelessController = "1356_3302";
dualSenseEdgeWirelessController = "1356_3570";
dualShock4_Cuhzct1x = "1356_1476";
dualShock4_Cuhzct2x = "1356_2508";
xboxController = "1118_2834";
xboxEliteSeries2Controller = "1118_2816";
xboxOneController2015 = "1118_733";
xboxOneWirelessController = "1118_736";
xboxOneEliteController = "1118_739";
xboxOneController = "1118_746";
XboxOneSController = "1118_765";
xboxWirelessAdapterForWindows = "1118_766";
backboneOne = "13706_770";
nsPro = "1406_8201";
razerDefault = "5426_*";
razerWolverineV2Pro = "5426_4112";
razerRaijuTournament = "5426_4103";
exports.deviceIdMap = new Map([[dualSenseWirelessController, 3], [dualSenseEdgeWirelessController, 3], [dualShock4_Cuhzct1x, 3], [dualShock4_Cuhzct2x, 3], [xboxController, 2], [xboxEliteSeries2Controller, 2], [xboxOneController2015, 2], [xboxOneWirelessController, 2], [xboxOneEliteController, 2], [xboxOneController, 2], [XboxOneSController, 2], [xboxWirelessAdapterForWindows, 2], [backboneOne, 6], [nsPro, 7], [razerDefault, 2], [razerWolverineV2Pro, 4], [razerRaijuTournament, 4]]);
class InputDevice
{
    static Initialize()
    {
        switch (Platform_1.Platform.Type)
        {
            case 1:
            case 2:
            case 12:
                InputDevice.f8o = 5;
                break;
            case 8:
            case 5:
            case 3:
                InputDevice.f8o = 1;
                break;
            case 9:
                InputDevice.f8o = 2;
                break;
            case 6:
                InputDevice.f8o = 3;
                break;
            case 7:
                InputDevice.f8o = 4;
                break;
            default:
                InputDevice.f8o = 1
        }
        LauncherLog_1.LauncherLog.Info("[PlatformSdkNew]初始化输入类型", ["PlatformType", InputDevice.f8o]), Platform_1.Platform.IsPcPlatform() || InputDevice.eqa()
    }
    static cXi(e)
    {
        if (InputDevice.f8o !== e)
        {
            var t = InputDevice.f8o;
            InputDevice.f8o = e, LauncherLog_1.LauncherLog.Info("[PlatformSdkNew]设置输入方式", ["lastInputController", t], ["InputController", InputDevice.f8o]);
            for (const r of InputDevice.tqa) r(t, e)
        }
    }
    static uEa()
    {
        var t = UE.RawInputFunctionLibrary.GetRegisteredDevices();
        if (t && 0 !== t.Num())
        {
            for (let e = 0; e < t.Num(); e++)
            {
                var r, n;
                o = t.Get(e);
                i = o.VendorID + "_" + o.ProductID;
                o = exports.deviceIdMap.get(i);
                if (o) return o;
                for ([r, n] of exports.deviceIdMap)
                {
                    var a = r.indexOf("_*");
                    if (!(a <= 0 || a !== r.length - 2))
                    {
                        a = r.substring(0, a);
                        if (i.startsWith(a)) return n
                    }
                }
            }
            return 2
        }
    }
    static eqa()
    {
        if (Platform_1.Platform.IsPs5Platform()) return InputDevice.iqa(4), !0;
        if (Platform_1.Platform.IsPcPlatform())
        {
            var e = InputDevice.uEa();
            if (e) return InputDevice.iqa(e), !0
        }
        var t = UE.KismetSystemLibrary.GetCurrentActiveGamepadName();
        if (LauncherLog_1.LauncherLog.Info("[PlatformSdkNew]当前激活的手柄", ["设备名", t]), Platform_1.Platform.IsAndroidPlatform())
        {
            if ("None" !== t)
            {
                var r, n;
                e = exports.deviceIdMap.get(t);
                if (e) return InputDevice.iqa(e), !0;
                for ([r, n] of exports.deviceIdMap)
                {
                    var o = r.search(/[*_]/);
                    if (!(o <= 0))
                    {
                        o = r.substring(0, o);
                        if (t.startsWith(o)) return InputDevice.iqa(n), !0
                    }
                }
            }
            return !1
        }
        return Platform_1.Platform.IsIOSPlatform() ? !("None" === t || (t.includes("Xbox") ? (InputDevice.iqa(2), 0) : t.includes("DualShock") ? (InputDevice.iqa(4), 0) : t.includes("BackBoneOne") ? (InputDevice.iqa(6), 0) : !t.includes("nspro") || (InputDevice.iqa(7), 0))) : !!Platform_1.Platform.IsOpenHarmonyPlatform() && "None" !== t && (t.includes("Pro Controller") ? InputDevice.iqa(7) : t.includes("Backbone") ? InputDevice.iqa(6) : t.includes("PS5") || t.includes("DualSense") ? InputDevice.iqa(4) : t.includes("PS4") ? InputDevice.iqa(3) : InputDevice.iqa(2), !0)
    }
    static iqa(e)
    {
        InputDevice.cXi(e)
    }
    static SwitchInputControllerTypeByKey(e)
    {
        UE.KismetInputLibrary.Key_IsGamepadKey(e) ? InputDevice.eqa() || InputDevice.iqa(2) : UE.KismetInputLibrary.Key_IsKeyboardKey(e) || UE.KismetInputLibrary.Key_IsMouseButton(e) ? InputDevice.iqa(1) : InputDevice.iqa(5)
    }
    static SwitchInputControllerTypeByMouseMove()
    {
        InputDevice.iqa(1)
    }
    static RegisterInputChangeDelegate(e)
    {
        InputDevice.tqa.add(e)
    }
    static UnRegisterInputChangeDelegate(e)
    {
        InputDevice.tqa.delete(e)
    }
    static IsInKeyBoard()
    {
        return 1 === InputDevice.f8o
    }
    static IsInTouch()
    {
        return 5 === InputDevice.f8o
    }
    static IsInGamepad()
    {
        return InputDevice.IsPsGamepad() || InputDevice.IsXboxGamepad() || InputDevice.IsBackBoneGamepad() || InputDevice.IsNsProGamepad()
    }
    static IsPsGamepad()
    {
        return 3 === InputDevice.f8o || 4 === InputDevice.f8o
    }
    static IsXboxGamepad()
    {
        return 2 === InputDevice.f8o
    }
    static IsBackBoneGamepad()
    {
        return 6 === InputDevice.f8o
    }
    static IsNsProGamepad()
    {
        return 7 === InputDevice.f8o
    }
}(exports.InputDevice = InputDevice).f8o = void 0;
InputDevice.tqa = new Set;
//# sourceMappingURL=InputDevice.js.map
