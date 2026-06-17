"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightDetailAttrItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer"),
    RoleDefine_1 = require("../../../../../RoleUi/RoleDefine"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class MotorFightDetailAttrItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Lo = void 0, this.SPe = void 0, this.QLg = () => !!this.Lo.Desc, this
            .OnToggleClick = e => {
                e = 1 === e, this.GetItem(5)
                    .SetUIActive(e), e = e ? "Show" : "Hide";
                this.SPe && (this.SPe.StopCurrentSequence(), this.SPe.PlayLevelSequenceByName(e))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.OnToggleClick]
        ]
    }
    OnStart() {
        var e = this.GetExtendToggle(0);
        e.CanExecuteChange.Unbind(), e.CanExecuteChange.Bind(this.QLg), this.SPe = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.GetItem(5)
            .SetUIActive(!1)
    }
    Refresh(e, t, i) {
        this.Lo = e.Config, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.Config.Name), this.GetSprite(
                4)
            ?.SetUIActive(0 < e.Config.Desc.length), e.Config.Desc && LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(6), e.Config.Desc);
        var r = this.GetSprite(1),
            i = (r.SetChangeColor(i % 2 != 0, r.changeColor), e.Type);
        let o = void 0;
        (o = 1 === i ? ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel
            .MotorcycleKscEntity : ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel
            ?.KscPlayerEntity) ? (r = o.GetSkillComp()
            ?.AttrSet_?.Attrs_) ? (r = (r.Get(e.Config.AttriId) ?? 0) * e.Config.Ratio * RoleDefine_1.MUL_RATIO,
            e = e.Config.IsNeedPercentSign ? "%" : "", this.GetText(3)
            ?.SetText(r + e)) : Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "实体属性不存在", [
            "type", i
        ]): Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "实体不存在", ["type", i])
    }
    OnBeforeDestroy() {
        this.SPe && (this.SPe.Clear(), this.SPe = void 0)
    }
}
exports.MotorFightDetailAttrItem = MotorFightDetailAttrItem;
//# sourceMappingURL=MotorFightDetailAttrItem.js.map
