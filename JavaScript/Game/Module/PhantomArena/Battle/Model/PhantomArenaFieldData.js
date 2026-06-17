"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaFieldData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
class PhantomArenaFieldData {
    constructor() {
        this.CardData = void 0, this.QQm = 0
    }
    get CardConfigId() {
        return this.CardData?.ConfigId ?? 0
    }
    get IsOwn() {
        return !!this.CardData && !this.CardData.IsNpcCard
    }
    get ClickActiveSkillId() {
        return this.CardData?.ClickActiveSkillId ?? 0
    }
    get CurrentCd() {
        return this.CardData?.SkillCd ?? 0
    }
    get MaxCd() {
        return this.CardData?.SkillCdMax ?? 0
    }
    get CurEffectCount() {
        return this.CardData?.CurEffectCount ?? 0
    }
    get MaxEffectCount() {
        return this.CardData?.MaxEffectCount ?? 0
    }
    get HasClickActiveSkill() {
        return 0 < this.ClickActiveSkillId
    }
    get HasCountSkill() {
        return this.CardData?.HasCountSkill ?? !1
    }
    get IsCanInteractive() {
        return !!this.HasClickActiveSkill && !this.IsInSkillCd
    }
    get FieldName() {
        return this.CardData ? ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this
                .CardData.ConfigId)
            .Name : ""
    }
    get FieldEffectResource() {
        var e;
        return this.CardData ? (e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this
                .CardData.ConfigId), ConfigManager_1.ConfigManager.PhantomArenaConfig
            .GetPhantomBattleElementConfig(e.Element)
            .FieldActivateUi) : ""
    }
    get FieldActivateMaterial() {
        var e;
        return this.CardData ? (e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this
                .CardData.ConfigId), ConfigManager_1.ConfigManager.PhantomArenaConfig
            .GetPhantomBattleElementConfig(e.Element)
            .FieldActivateMaterial) : ""
    }
    get FieldBg() {
        return this.CardData ? ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this
                .CardData.ConfigId)
            .FieldBg : ""
    }
    get FieldElementNiagara() {
        var e;
        return this.CardData ? (e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this
                .CardData.ConfigId), ConfigManager_1.ConfigManager.PhantomArenaConfig
            .GetPhantomBattleElementConfig(e.Element)
            .FieldElementNiagara) : ""
    }
    get FieldActivateElementNiagara() {
        var e;
        return this.CardData ? (e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this
                .CardData.ConfigId), ConfigManager_1.ConfigManager.PhantomArenaConfig
            .GetPhantomBattleElementConfig(e.Element)
            .FieldActivateElementNiagara) : ""
    }
    get FieldAudio() {
        var e;
        return this.CardData ? (e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this
                .CardData.ConfigId), ConfigManager_1.ConfigManager.PhantomArenaConfig
            .GetPhantomBattleElementConfig(e.Element)
            .FieldAudio) : ""
    }
    get BaseColor() {
        if (this.CardData) {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.CardData
                    .ConfigId),
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleEffectConfig(e.EffectId);
            if (e) return e.BaseColor
        }
        return ""
    }
    get BackGroundColor() {
        if (this.CardData) {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.CardData
                    .ConfigId),
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleEffectConfig(e.EffectId);
            if (e) return e.BackGroundColor
        }
        return ""
    }
    get FieldIcon() {
        if (this.CardData) {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.CardData
                    .ConfigId),
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleEffectConfig(e.EffectId);
            if (e) return e.FieldIcon
        }
        return ""
    }
    get FieldRing() {
        if (this.CardData) {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.CardData
                    .ConfigId),
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleEffectConfig(e.EffectId);
            if (e) return e.FieldRing
        }
        return ""
    }
    get FieldActivateIcon() {
        if (this.CardData) {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.CardData
                    .ConfigId),
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleEffectConfig(e.EffectId);
            if (e) return e.FieldActivateIcon
        }
        return ""
    }
    get FieldActivateRing() {
        if (this.CardData) {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.CardData
                    .ConfigId),
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleEffectConfig(e.EffectId);
            if (e) return e.FieldActivateRing
        }
        return ""
    }
    get FieldButtonColor() {
        if (this.CardData) {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.CardData
                    .ConfigId),
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleEffectConfig(e.EffectId);
            if (e) return e.FieldButtonColor
        }
        return ""
    }
    get FieldNorColor() {
        if (this.CardData) {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.CardData
                    .ConfigId),
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleEffectConfig(e.EffectId);
            if (e) return e.FieldNorColor
        }
        return ""
    }
    get FieldActivateColor() {
        if (this.CardData) {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.CardData
                    .ConfigId),
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleEffectConfig(e.EffectId);
            if (e) return e.FieldActivateColor
        }
        return ""
    }
    get FieldLightColor() {
        if (this.CardData) {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.CardData
                    .ConfigId),
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleEffectConfig(e.EffectId);
            if (e) return e.FieldLightColor
        }
        return ""
    }
    get FieldReleaseColor() {
        if (this.CardData) {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.CardData
                    .ConfigId),
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleEffectConfig(e.EffectId);
            if (e) return e.FieldReleaseColor
        }
        return ""
    }
    get FieldSkillTexRelease() {
        if (this.CardData) {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.CardData
                    .ConfigId),
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleEffectConfig(e.EffectId);
            if (e) return e.FieldSkillTexRelease
        }
        return ""
    }
    get FieldSkillTexBg() {
        if (this.CardData) {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.CardData
                    .ConfigId),
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleEffectConfig(e.EffectId);
            if (e) return e.FieldSkillTexBg
        }
        return ""
    }
    get FieldSkillTexIcon() {
        if (this.CardData) {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.CardData
                    .ConfigId),
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleEffectConfig(e.EffectId);
            if (e) return e.FieldSkillTexIcon
        }
        return ""
    }
    get FieldTexSmokeColor() {
        if (this.CardData) {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.CardData
                    .ConfigId),
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleEffectConfig(e.EffectId);
            if (e) return e.FieldTexSmokeColor
        }
        return ""
    }
    get IsInSkillCd() {
        return 0 < this.CurrentCd
    }
    get SealRemainRound() {
        return this.QQm
    }
    get IsInSeal() {
        return 0 < this.QQm
    }
    SetSealRemainRound(e) {
        void 0 !== this.CardData && (this.QQm = e)
    }
    SetCardData(e) {
        this.CardData = e
    }
}
exports.PhantomArenaFieldData = PhantomArenaFieldData;
//# sourceMappingURL=PhantomArenaFieldData.js.map
