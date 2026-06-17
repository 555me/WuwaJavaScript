"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightSummaryAttrItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    KscSubControllerBase_1 = require("../../../../../../KuroSimpleCombat/KscSubControllerBase"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    RoleDefine_1 = require("../../../../../RoleUi/RoleDefine"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    MotorFightDefine_1 = require("../../MotorFightDefine"),
    WINGMAN_ATTACK_SPEED_ID = 1019;
class MotorFightSummaryAttrItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText]
        ]
    }
    Refresh(e, r, t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), MotorFightDefine_1.motorFightAttrShowTypeToName[
        e]);
        let o = void 0;
        var i, l, s;
        0 === e ? o = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel
            ?.KscPlayerEntity : 1 === e && (s = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
                .CurSubModel, o = s.MotorcycleKscEntity), o ? (s = o.GetSkillComp()
                ?.AttrSet_?.Attrs_) ? (this.KLg(s), 0 === e ? (l = s.Get(220) ?? 1, i = s.Get(221) ?? 0, l =
                Math.ceil(l * (1 + i * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND)), this.GetText(2)
                ?.SetText(l.toString())) : (i = ConfigManager_1.ConfigManager.MotorFightConfig
                .GetMotorFightAttrShowById(WINGMAN_ATTACK_SPEED_ID), LguiUtil_1.LguiUtil.SetLocalTextNew(
                    this.GetText(5), i.Name), l = (s.Get(i.AttriId) ?? 0) * i.Ratio * RoleDefine_1
                .MUL_RATIO, s = i.IsNeedPercentSign ? "%" : "", this.GetText(2)
                ?.SetText(l + s))) : Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71,
                "实体属性不存在", ["type", e]) : Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71,
                "实体不存在", ["type", e])
    }
    KLg(e) {
        var r = e.Get(7) ?? 1,
            t = e.Get(11) ?? 0,
            r = Math.ceil(r * (1 + t * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND)),
            t = (this.GetText(1)
                ?.SetText(r.toString()), e.Get(8) ?? 0),
            r = e.Get(14) ?? 0,
            t = Math.ceil(t * (1 + r * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND) / 100),
            r = (this.GetText(3)
                ?.SetText(t + "%"), e.Get(9) ?? 0);
        this.GetText(4)
            ?.SetText(r / 100 + "%")
    }
}
exports.MotorFightSummaryAttrItem = MotorFightSummaryAttrItem;
//# sourceMappingURL=MotorFightSummaryAttrItem.js.map
