"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuestUtil = void 0;
const ue_1 = require("ue");
Log_1 = require("../../../Core/Common/Log");
Vector_1 = require("../../../Core/Utils/Math/Vector");
ObjectUtils_1 = require("../../../Core/Utils/ObjectUtils");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
InputManager_1 = require("../../Ui/Input/InputManager");
UiManager_1 = require("../../Ui/UiManager");
GeneralLogicTreeUtil_1 = require("../GeneralLogicTree/GeneralLogicTreeUtil");
MapDefine_1 = require("../Map/MapDefine");
LguiUtil_1 = require("../Util/LguiUtil");
class QuestUtil
{

    static SetTrackDistanceText(e, r)
    {

        if (!e || !ObjectUtils_1.ObjectUtils.IsValid(e)) return !1;
        if (!r) return !1;
        var a = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation();
        if (!a) return !1;
        let t = 0;
        t = r instanceof Vector_1.Vector ? Vector_1.Vector.Dist(r, a) * MapDefine_1.FLOAT_0_01 : ue_1.Vector.Dist(r, a.ToUeVectorOld()) * MapDefine_1.FLOAT_0_01;
        t = Math.round(t);
        var r = r.Z - a.Z;
        a = t.toString();
        LguiUtil_1.LguiUtil.SetLocalText(e, "Meter", a);
        let i = e.GetText();
        return 300 < r ? (a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_YellowArrowUp"), i += `<texture=${

a
}/>`) : r < -300 && (a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_YellowArrowDown"), i += `<texture=${

a
}/>`);
        e.SetText(i), !0
    }
    static GetQuestMarkId(e, r)
    {

        if (r)
        {

            r = ConfigManager_1.ConfigManager.MapConfig.GetTaskMarkConfigByQuestId(r);
            if (r) return r.MarkId
        }
        return ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestTypeMarkId(e)
    }
    static GetQuestMarkIconPathByQuestId(e)
    {

        var r = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(e);
        r = ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestTypeConfig(r?.Type ?? 0);
        return r ? (r = this.GetQuestMarkId(r.MainId, e) ?? 0, ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestTypeMark(r)) : ""
    }
    static HandleTrackCustomBoard(e; r = !1)
    {

        return !!e && !(r && !InputManager_1.InputManager.IsAllowOpenViewByShortcutKey() || !e.TrackPhoneMessageBoard || (r = e.TrackPhoneMessageBoard.PhoneMessageId ?? 0, (e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(r)) ? ModelManager_1.ModelManager.PhoneMsgModel.IsPhoneMsgUnlock(r) ? (UiManager_1.UiManager.IsViewOpen("PhoneMsgPanelViewBig") || UiManager_1.UiManager.IsViewOpen("PhoneMsgPanelViewSmall") ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 74, "手机短信界面已打开，无需重复打开") : (e = {

            ShortMessage: e,
            NeedShowTips: !1,
            NeedForceReadAllMsg: !1,
            OpenWay: 3,
            ViewType: 1
        }, UiManager_1.UiManager.OpenView("PhoneMsgPanelViewBig", e)), 0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Quest", 74, "短信未解锁，无法追踪", ["短信ID", r]), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Quest", 74, "找不到对应的短信配置", ["短信ID", r]), 1)))
    }
}
exports.QuestUtil = QuestUtil;
//# sourceMappingURL=QuestUtil.js.map
