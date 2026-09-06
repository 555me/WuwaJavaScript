"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillButtonCustomHandleButtonDisappear = exports.SkillButtonCustomHandleExploreAsFight = exports.SkillButtonCustomHandleOverrideAttributeColorByTag = exports.SkillButtonCustomHandleHoldRingFxSimulateRestore = exports.SkillButtonCustomHandleSharedHoldRingFx = exports.SkillButtonCustomHandleDotIndicator = exports.SkillButtonCustomHandleAimisiMobileUpDown = exports.SkillButtonCustomHandleZanNiUltimate = exports.SkillButtonCustomHandleHackFollowAttach = exports.SkillButtonCustomHandleKeLaiTaUltimate = exports.SkillButtonCustomHandleBase = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
class SkillButtonCustomHandleBase
{
    constructor()
    {
        this.HandleType = 0;
        this.SkillButtonData = void 0;
        this.TagIds = [];
        this.BuffIds = [];
        this.Params = [];
        this.ForceEnable = !1;
        this.SkillCdModifyMark = !1;
        this.EnableModifyMark = !1;
        this.CustomHdModifyMark = !1;
        this.EnableSlideControlModifyMark = !1;
        this.CustomSkillTexturePathModifyMark = !1;
        this.CustomSkillIconNameModifyMark = !1;
        this.CustomHdMarkFrom = -1
    }
    Init(t)
    {
        this.SkillButtonData = t;
        this.OnInit()
    }
    OnInit()
    {}
    Refresh()
    {}
    RefreshByTagChanged()
    {}
    RefreshOnInputControllerChange()
    {
        return !1
    }
    ClearModifyMark()
    {
        this.SkillCdModifyMark = !1;
        this.EnableModifyMark = !1;
        this.CustomHdModifyMark = !1;
        this.EnableSlideControlModifyMark = !1;
        this.CustomSkillTexturePathModifyMark = !1;
        this.CustomSkillIconNameModifyMark = !1
    }
    GetCustomRemainingCoolDown()
    {
        return 0
    }
}
class SkillButtonCustomHandleKeLaiTaUltimate extends(exports.SkillButtonCustomHandleBase = SkillButtonCustomHandleBase)
{
    OnInit()
    {
        this.SkillButtonData && (this.SkillButtonData.HideCoolDownTextCustom = !0)
    }
    Refresh()
    {
        var t, s;
        !this.SkillButtonData || this.TagIds.length < 1 || this.BuffIds.length < 1 || (s = this.SkillButtonData.GameplayTagComponent; t = this.SkillButtonData.BuffComponent, s && t && (this.SkillButtonData.IsLimitCountCustom = !1; this.SkillButtonData.RemainingCountCustom = 0, s.HasTag(this.TagIds[0]) ? (this.ForceEnable || (this.ForceEnable = !0; this.EnableModifyMark = !0), 1 < this.TagIds.length && (this.SkillButtonData.RemainingCountCustom = s.GetTagCount(this.TagIds[1]), 0 < this.SkillButtonData.RemainingCountCustom) && (this.SkillButtonData.IsLimitCountCustom = !0); s = t.GetBuffById(this.BuffIds[0]); this.SkillButtonData.TotalCoolDownCustom = s?.Duration ?? 0) : (this.SkillButtonData.TotalCoolDownCustom = 0; this.ForceEnable && (this.ForceEnable = !1; this.EnableModifyMark = !0))))
    }
    GetCustomRemainingCoolDown()
    {
        var t;
        return this.SkillButtonData && !(this.SkillButtonData.TotalCoolDownCustom <= 0) && (t = this.SkillButtonData.BuffComponent) && (t = t.GetBuffById(this.BuffIds[0])) ? t.GetRemainDuration() : 0
    }
    RefreshByTagChanged()
    {
        this.Refresh();
        this.SkillCdModifyMark = !0
    }
}
exports.SkillButtonCustomHandleKeLaiTaUltimate = SkillButtonCustomHandleKeLaiTaUltimate;
class SkillButtonCustomHandleHackFollowAttach extends SkillButtonCustomHandleBase
{
    constructor()
    {
        super(...arguments);
        this.P2_ = void 0
    }
    OnInit()
    {
        this.SkillButtonData && (this.P2_ = this.SkillButtonData.GetEntityHandle()?.Entity?.GetComponent(319))
    }
    Refresh()
    {
        var t;
        this.SkillButtonData && this.P2_ && (this.TagIds.length < 1 || (t = this.SkillButtonData.GameplayTagComponent; this.SkillButtonData.IsLimitCountCustom = !0; this.SkillButtonData.RemainingCountCustom = t?.GetTagCount(this.TagIds[0]) ?? 0))
    }
    RefreshByTagChanged()
    {
        this.Refresh();
        this.SkillCdModifyMark = !0
    }
}
exports.SkillButtonCustomHandleHackFollowAttach = SkillButtonCustomHandleHackFollowAttach;
class SkillButtonCustomHandleZanNiUltimate extends SkillButtonCustomHandleBase
{
    OnInit()
    {
        this.SkillButtonData && (this.SkillButtonData.HideCoolDownTextCustom = !0)
    }
    Refresh()
    {
        if (this.SkillButtonData && !(this.TagIds.length < 1 || this.BuffIds.length < 1))
        {
            var i = this.SkillButtonData.GameplayTagComponent;
            t = this.SkillButtonData.BuffComponent;
            if (i && t)
                if (i.HasTag(this.TagIds[0]))
                {
                    let s = !0;
                    for (let t = 1; t < this.TagIds.length; t++)
                        if (i.HasTag(this.TagIds[t]))
                        {
                            s = !1;
                            break
                        } this.ForceEnable !== s && (this.ForceEnable = s; this.EnableModifyMark = !0);
                    t = t.GetBuffById(this.BuffIds[0]);
                    this.SkillButtonData.TotalCoolDownCustom = t?.Duration ?? 0
                }
            else this.SkillButtonData.TotalCoolDownCustom = 0;
            this.ForceEnable && (this.ForceEnable = !1; this.EnableModifyMark = !0)
        }
    }
    RefreshByTagChanged()
    {
        this.Refresh();
        this.SkillCdModifyMark = !0
    }
}
exports.SkillButtonCustomHandleZanNiUltimate = SkillButtonCustomHandleZanNiUltimate;
class SkillButtonCustomHandleAimisiMobileUpDown extends SkillButtonCustomHandleBase
{
    Refresh()
    {
        var t, s, i, h;
        !this.SkillButtonData || this.TagIds.length < 1 || (t = this.SkillButtonData.IsEnableSlideControl; s = this.SkillButtonData.CustomSkillTexturePath; i = this.SkillButtonData.CustomSkillIconName, Info_1.Info.IsInTouch() && (h = this.SkillButtonData.GameplayTagComponent) && !h.HasTag(this.TagIds[0]) && h.HasTag(this.TagIds[1]) ? (this.SkillButtonData.CustomSkillTexturePath = 0 < this.Params.length ? this.Params[0] : void 0; this.SkillButtonData.CustomSkillIconName = 1 < this.Params.length ? this.Params[1] : void 0; this.SkillButtonData.IsEnableSlideControl = !0) : (this.SkillButtonData.CustomSkillIconName = void 0; this.SkillButtonData.CustomSkillTexturePath = void 0; this.SkillButtonData.IsEnableSlideControl = !1); this.EnableSlideControlModifyMark = t !== this.SkillButtonData.IsEnableSlideControl; this.CustomSkillTexturePathModifyMark = s !== this.SkillButtonData.CustomSkillTexturePath; this.CustomSkillIconNameModifyMark = i !== this.SkillButtonData.CustomSkillIconName)
    }
    RefreshByTagChanged()
    {
        this.Refresh()
    }
    RefreshOnInputControllerChange()
    {
        return this.Refresh(), !0
    }
}
exports.SkillButtonCustomHandleAimisiMobileUpDown = SkillButtonCustomHandleAimisiMobileUpDown;
class SkillButtonCustomHandleDotIndicator extends SkillButtonCustomHandleBase
{
    constructor()
    {
        super(...arguments);
        this.RO = 0;
        this.xst = ""
    }
    OnInit()
    {
        this.Params.length < 1 || "" === this.Params[0] ? this.RO = 0 : this.RO = Number(this.Params[0]), 2 <= this.Params.length && (this.xst = this.Params[1])
    }
    Refresh()
    {
        var t;
        this.SkillButtonData && (!(this.TagIds.length < 2 || 0 !== this.RO && this.SkillButtonData.GetActionType() !== this.RO) ? (t = this.SkillButtonData.GameplayTagComponent; this.SkillButtonData.IsEnableDotIndicator = t?.HasTag(this.TagIds[0]) ?? !1; this.SkillButtonData.DotIndicatorCount = t?.GetTagCount(this.TagIds[1]) ?? 0; this.SkillButtonData.DotIndicatorIconPath = this.xst; this.CustomHdModifyMark = !0; this.CustomHdMarkFrom = 5) : this.WBp())
    }
    WBp()
    {
        this.SkillButtonData && (this.SkillButtonData.IsEnableDotIndicator = !1; this.SkillButtonData.DotIndicatorCount = 0; this.SkillButtonData.DotIndicatorIconPath = void 0)
    }
    RefreshByTagChanged()
    {
        this.Refresh()
    }
    RefreshOnInputControllerChange()
    {
        return this.Refresh(), !0
    }
}
exports.SkillButtonCustomHandleDotIndicator = SkillButtonCustomHandleDotIndicator;
class SkillButtonCustomHandleSharedHoldRingFx extends SkillButtonCustomHandleBase
{
    Refresh()
    {
        if (this.SkillButtonData && !(this.Params.length < 2))
        {
            this.SkillButtonData.SharedHoldRingFxActions = [];
            for (const t of this.Params) this.SkillButtonData.SharedHoldRingFxActions.push(Number(t));
            this.CustomHdModifyMark = !0;
            this.CustomHdMarkFrom = 6
        }
    }
}
exports.SkillButtonCustomHandleSharedHoldRingFx = SkillButtonCustomHandleSharedHoldRingFx;
class SkillButtonCustomHandleHoldRingFxSimulateRestore extends SkillButtonCustomHandleBase
{
    Refresh()
    {
        if (this.SkillButtonData && !(this.Params.length < 1 || this.Params.length !== this.TagIds.length))
        {
            this.SkillButtonData.HoldRingFxRestoreMap = new Map;
            for (let t = 0; t < this.Params.length; t++) this.SkillButtonData.HoldRingFxRestoreMap.set(this.TagIds[t], Number(this.Params[t]));
            this.CustomHdModifyMark = !0;
            this.CustomHdMarkFrom = 7
        }
    }
}
exports.SkillButtonCustomHandleHoldRingFxSimulateRestore = SkillButtonCustomHandleHoldRingFxSimulateRestore;
class SkillButtonCustomHandleOverrideAttributeColorByTag extends SkillButtonCustomHandleBase
{
    Refresh()
    {
        if (this.SkillButtonData && 0 !== this.TagIds.length && this.TagIds.length === this.Params.length)
        {
            var s, i;
            h = this.SkillButtonData.GameplayTagComponent;
            e = this.SkillButtonData.GetCustomOverrideFrameSpriteColor();
            o = this.SkillButtonData.GetCustomOverrideMaxAttributeColor();
            for (let t = 0; t < this.TagIds.length; t++)
                if (h?.HasTag(this.TagIds[t])) return s = UE.Color.FromHex(this.Params[t]);
            i = new UE.LinearColor(s), e && o && s.op_Equality(e) && i.op_Equality(o) ? void 0 : (this.SkillButtonData.SetCustomOverrideFrameSpriteColor(s); this.SkillButtonData.SetCustomOverrideMaxAttributeColor(i); this.CustomHdModifyMark = !0, void(this.CustomHdMarkFrom = 8));
            (e || o) && (this.SkillButtonData.SetCustomOverrideFrameSpriteColor(void 0); this.SkillButtonData.SetCustomOverrideMaxAttributeColor(void 0); this.CustomHdModifyMark = !0; this.CustomHdMarkFrom = 8)
        }
    }
    RefreshByTagChanged()
    {
        this.Refresh()
    }
}
exports.SkillButtonCustomHandleOverrideAttributeColorByTag = SkillButtonCustomHandleOverrideAttributeColorByTag;
class SkillButtonCustomHandleExploreAsFight extends SkillButtonCustomHandleBase
{
    OnInit()
    {
        if (this.SkillButtonData)
            for (const t of this.TagIds) this.SkillButtonData.ExploreAsFightTagIds.push(t)
    }
}
exports.SkillButtonCustomHandleExploreAsFight = SkillButtonCustomHandleExploreAsFight;
class SkillButtonCustomHandleButtonDisappear extends SkillButtonCustomHandleBase
{
    OnInit()
    {
        this.SkillButtonData && (this.SkillButtonData.ButtonDisappearIconPath = 0 < this.Params.length && "" !== this.Params[0] ? this.Params[0] : void 0)
    }
    Refresh()
    {
        this.RefreshByTagChanged()
    }
    RefreshByTagChanged()
    {
        var t;
        !this.SkillButtonData || this.TagIds.length < 1 || (t = this.SkillButtonData.GameplayTagComponent?.HasTag(this.TagIds[0]) ?? !1; this.SkillButtonData.IsButtonDisappear !== t && (this.SkillButtonData.IsButtonDisappear = t; this.CustomHdModifyMark = !0; this.CustomHdMarkFrom = 10))
    }
}
exports.SkillButtonCustomHandleButtonDisappear = SkillButtonCustomHandleButtonDisappear;
//# sourceMappingURL=SkillButtonCustomHandle.js.map
