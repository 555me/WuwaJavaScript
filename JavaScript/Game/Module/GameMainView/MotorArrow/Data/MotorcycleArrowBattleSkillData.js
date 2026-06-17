"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleArrowBattleSkillData = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    InputEnums_1 = require("../../../../Input/InputEnums"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    BattleSkillDataBase_1 = require("../../Data/BattleSkillDataBase");
class MotorcycleArrowBattleSkillData extends BattleSkillDataBase_1.BattleSkillDataBase {
    constructor(t) {
        super(), this.bSo = !1, this.wmo = void 0, this.FUd = void 0, this.VNd = void 0, this.$Bg = void 0, this
            .WBg = 211, this.QBg = 210, this.Aot = void 0, this.xSo = void 0, this.wSo = "", this.CnC = "", this
            .DelegateAttrChange = void 0, this.DelegateMaxAttrChange = void 0, this.KBg = (t, i) => {
                this.UpdateAttrChange()
            }, this.XBg = (t, i) => {
                this.UpdateAttrChange()
            }, this.wmo = t, this.IsVisibleInternal = !1;
        t = CommonParamById_1.configCommonParamById.GetStringConfig("MotorArrowSkillColor"), t && (this.Aot = UE
                .Color.FromHex(t)), t = CommonParamById_1.configCommonParamById.GetStringConfig(
                "MotorArrowSkillEffectColor"), t && (this.xSo = new UE.LinearColor(UE.Color.FromHex(t))), t =
            CommonParamById_1.configCommonParamById.GetStringConfig("MotorArrowSkillEffectPath"), t && (this
                .wSo = t), t = CommonParamById_1.configCommonParamById.GetStringConfig(
                "MotorArrowSkillEffectPathPC");
        t && (this.CnC = t)
    }
    OnInitData() {
        this.wmo && (this.FUd = this.VUd())
    }
    VUd() {
        var t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSkillButtonConfigByType(5);
        if (t)
            for (const i of t)
                if (i.ActionName === this.GetActionName()) return i
    }
    GetSkillId() {
        return this.wmo
    }
    GetSkillTexturePath() {
        return this.FUd?.SkillIcon
    }
    GetActionType() {
        return this.FUd ? this.FUd.ButtonType : InputEnums_1.EInputAction.None
    }
    GetButtonType() {
        return this.FUd ? this.FUd.ButtonType : InputEnums_1.EInputAction.None
    }
    GetFrameSpriteColor() {
        return this.Aot
    }
    GetMaxAttributeColor() {
        return this.xSo
    }
    GetMaxAttributeEffectPath() {
        return Info_1.Info.IsInTouch() ? this.wSo : this.CnC
    }
    RefreshIsEnable() {
        var t = this.GetAttribute(),
            i = this.GetMaxAttribute();
        this.bSo = i <= t && 0 < t
    }
    IsEnable() {
        return this.bSo
    }
    GetAttribute() {
        return this.VNd?.Get(this.WBg) ?? 0
    }
    GetMaxAttribute() {
        return this.VNd?.Get(this.QBg) ?? 0
    }
    HasAttribute() {
        return !0
    }
    InitAttrData(t) {
        var t = t?.GetSkillComp()
            ?.AttrSet_,
            i = t?.Attrs_;
        i ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiComponent", 85, "[摩托战斗]技能按钮获取属性成功"), this.VNd = i, this
                .$Bg = t, this.DelegateAttrChange = (0, puerts_1.toManualReleaseDelegate)(this.KBg), t
                .AssignAttrListen(this.WBg, this.DelegateAttrChange), this.DelegateMaxAttrChange = (0, puerts_1
                    .toManualReleaseDelegate)(this.XBg), t.AssignAttrListen(this.QBg, this
                    .DelegateMaxAttrChange), this.RefreshIsEnable()) : Log_1.Log.CheckError() && Log_1.Log
            .Error("UiComponent", 85, "[摩托战斗]技能按钮获取属性失败")
    }
    UpdateAttrChange() {
        this.RefreshIsEnable(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnSkillButtonAttributeRefresh, this.GetButtonType())
    }
    SetVisible(t) {
        this.IsVisibleInternal = t
    }
    Clear() {
        this.$Bg && (this.DelegateAttrChange && (this.$Bg.RemoveAttrListen(this.WBg, this.DelegateAttrChange),
                this.DelegateAttrChange = void 0), this.DelegateMaxAttrChange && (this.$Bg.RemoveAttrListen(
                this.QBg, this.DelegateMaxAttrChange), this.DelegateMaxAttrChange = void 0), this.$Bg =
            void 0), (0, puerts_1.releaseManualReleaseDelegate)(this.KBg), (0, puerts_1
            .releaseManualReleaseDelegate)(this.XBg)
    }
}
exports.MotorcycleArrowBattleSkillData = MotorcycleArrowBattleSkillData;
//# sourceMappingURL=MotorcycleArrowBattleSkillData.js.map
