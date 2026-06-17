"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionDetailDescComponent = exports.VisionDetailDesc = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    HelpController_1 = require("../../../Help/HelpController"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    VisionFetterSuitItem_1 = require("./VisionFetterSuitItem"),
    NORMALCOLOR = "EBE5D7FF",
    GREENCOLOR = "E0D799FF",
    GRAYCOLOR = "F9FFFF6F",
    COUNTERHELPID = 59;
class VisionDetailDesc {
    constructor() {
        this.Title = "", this.TitleItemShowState = !0, this.JumpCallBack = void 0, this.NeedActiveState = !1, this
            .GreenActiveState = !1, this.NewState = !1, this.FetterId = 0, this.FetterData = void 0, this
            .IfMainPosition = !1, this.EmptyState = !1, this.EmptyText = "", this.EmptyContentText = "", this
            .SkillConfig = void 0, this.Level = 0, this.FetterGroupId = 0, this.X8i = !0, this
            .DoNotNeedCheckSimplyState = !1, this.NeedSimplyStateChangeAnimation = !1, this.AnimationState = !0,
            this.Quality = 0, this.TitleType = -1, this.EquipSameMonster = !1, this.EquipOverNeed = !1, this
            .CompareState = !1
    }
    SetNeedCheckChangeColor(t) {
        this.X8i = t
    }
    GetNeedCheckChangeColor() {
        return this.X8i
    }
    GetNeedWarn() {
        return this.EquipSameMonster || this.EquipOverNeed
    }
    GetIsFetterData() {
        return 0 < this.FetterId
    }
    static CreateEmptySkillDescData() {
        var t = new Array,
            i = new VisionDetailDesc;
        return i.TitleItemShowState = !0, i.Title = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                "VisionSkillTitle") ?? "", i.EmptyState = !0, i.EmptyText = MultiTextLang_1.configMultiTextLang
            .GetLocalTextNew("MainVisionEmpty") ?? "", i.TitleType = 0, t.push(i), t
    }
    static CreateEmptyFetterDescData() {
        var t = new Array,
            i = new VisionDetailDesc;
        return i.TitleItemShowState = !0, i.Title = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                "VisionFetterTitle") ?? "", i.EmptyState = !0, i.EmptyText = MultiTextLang_1.configMultiTextLang
            .GetLocalTextNew("FetterEmpty") ?? "", i.TitleType = 1, t.push(i), t
    }
    static CreateSameMonsterTips() {
        var t = new Array,
            i = new VisionDetailDesc;
        return i.Title = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("VisionFetterTitle") ?? "", i
            .EquipSameMonster = !0, i.TitleItemShowState = !1, t.push(i), t
    }
    static CreateOverNeedTips() {
        var t = new Array,
            i = new VisionDetailDesc;
        return i.Title = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("VisionFetterTitle") ?? "", i
            .EquipOverNeed = !0, i.TitleItemShowState = !1, t.push(i), t
    }
    static ConvertVisionSkillDescToDescData(t, i, e, s, r) {
        var n = new Array,
            h = new VisionDetailDesc,
            i = (h.TitleItemShowState = !0, h.SkillConfig = t, h.Level = i, h.Quality = r, h.IfMainPosition = e && !
                s, h.NeedActiveState = !0, h.GreenActiveState = !(!e || s), t.IfCounterSkill);
        return i ? (h.JumpCallBack = () => {
                HelpController_1.HelpController.OpenHelpById(COUNTERHELPID)
            }, h.Title = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("VisionCounterSkillText") ?? "") : h
            .Title = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("VisionSkillTitle") ?? "", n.push(h), n
    }
    static ConvertVisionFetterDataToDetailDescData(i, e, s, r = void 0) {
        var n = new Array,
            h = i.length;
        for (let t = 0; t < h; t++) {
            var a = new VisionDetailDesc;
            1 <= t && (a.TitleItemShowState = !1), a.Title = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                    "VisionFetterTitle") ?? "", a.NeedActiveState = !0, a.NewState = i[t].NewAdd, a
                .EquipSameMonster = e, a.EquipOverNeed = s ?? !1, i[t].ActiveState || i[t].NewAdd ? a
                .GreenActiveState = !0 : a.GreenActiveState = !1, a.FetterGroupId = i[t].FetterGroupId, a.FetterId =
                i[t].FetterId, a.FetterData = i[t], a.JumpCallBack = r, n.push(a)
        }
        return n
    }
}
exports.VisionDetailDesc = VisionDetailDesc;
class VisionDetailDescComponent extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.wqe = void 0, this.$8i = void 0, this.Y8i = void 0, this.J8i = void 0, this.z8i = !1, this
            .Z8i = () => {
                this.z8i && this.GetScrollViewWithScrollbar(0)
                    ?.ScrollTo(this.GetItem(2))
            }, this.e9i = () => {
                this.$8i && (this.$8i.forEach(t => {
                    t.NeedSimplyStateChangeAnimation = !0
                }), this.Refresh(this.$8i, !0))
            }, this.t9i = () => {
                this.z8i = !1
            }, this.wqe = t
    }
    async Init() {
        await this.CreateByActorAsync(this.wqe.GetOwner())
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIVerticalLayout]
        ]
    }
    async OnBeforeStartAsync() {
        this.Y8i = new VisionDetailDescItem(this.GetItem(1)), await this.Y8i.Init(), this.Y8i.SetActive(!0),
            this.J8i = new VisionDetailDescItem(this.GetItem(2)), await this.J8i.Init(), this.J8i.SetActive(!0),
            this.GetVerticalLayout(3)
            ?.OnRebuildLayoutDelegate.Bind(this.Z8i)
    }
    OnStart() {
        this.mSe()
    }
    GetTxtItemByIndex(t) {
        return 0 === t ? this.GetItem(1) : 1 === t ? (this.z8i = !0, this.GetItem(2)) : void 0
    }
    mSe() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeVisionSimplyState, this.e9i), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.GuideGroupFinished, this.t9i)
    }
    dSe() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeVisionSimplyState, this.e9i),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GuideGroupFinished, this.t9i)
    }
    Refresh(t, i = 0) {
        this.$8i = t;
        const e = new Array,
            s = new Array;
        t.forEach(t => {
            (t.SkillConfig || t.TitleItemShowState && 0 === t.TitleType) && e.push(t), (0 < t
                    .FetterId || t.TitleItemShowState && 1 === t.TitleType || t.GetNeedWarn()) && s
                .push(t)
        }), this.Y8i?.Update(e), this.J8i?.Update(s), t.forEach(t => {
            t.NeedSimplyStateChangeAnimation = !1
        })
    }
    OnBeforeDestroy() {
        this.dSe()
    }
}
exports.VisionDetailDescComponent = VisionDetailDescComponent;
class VisionDetailDescItem extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.wqe = void 0, this.CurrentData = void 0, this.Pe = void 0, this.eGe = void 0, this.sGe =
        () => new VisionDetailDescContentItem, this.i9i = () => {
            this.Pe && this.Pe.JumpCallBack && this.Pe.JumpCallBack()
        }, this.wqe = t
    }
    Clear() {}
    async Init() {
        await this.CreateByActorAsync(this.wqe.GetOwner()), this.SetUiActive(!0)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIVerticalLayout],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.i9i]
        ]
    }
    OnStart() {
        this.eGe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(7), this.sGe), this.GetItem(3)
            .SetUIActive(!1)
    }
    Update(t) {
        let i = void 0;
        const e = new Array;
        t.forEach(t => {
            (t.SkillConfig || t.TitleItemShowState && 0 === t.TitleType) && (i = t)
            .SkillConfig && e.push(i), (0 < t.FetterId || t.TitleItemShowState && 1 === t.TitleType || t
                .GetNeedWarn()) && (t.TitleItemShowState && (i = t), 0 < t.FetterId || t
                .GetNeedWarn()) && e.push(t)
        }), (this.Pe = i) && (this.mGe(i), this.o9i(i), this.Oxt(i), this.kxt(i), this.Vxt(i), this.Pqe(e))
    }
    Pqe(t) {
        this.eGe?.RefreshByData(t)
    }
    mGe(t) {
        this.GetText(0)
            .SetText(t.Title)
    }
    o9i(t) {
        this.GetButton(1)
            .RootUIComp.SetUIActive(void 0 !== t.JumpCallBack && !t.CompareState)
    }
    Oxt(t) {
        this.GetItem(2)
            .SetUIActive(t.EmptyState), t.EmptyState && this.GetItem(8)
            .SetUIActive(0 === t.TitleType)
    }
    Vxt(t) {
        this.GetText(5)
            .SetText(t.EmptyText)
    }
    kxt(t) {
        this.GetItem(4)
            .SetUIActive(t.TitleItemShowState)
    }
}
class VisionDetailDescContentItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.SPe = void 0, this.r9i = !0, this.CurrentData = void 0, this.bxt = void 0,
            this.Pe = void 0
    }
    Refresh(t, i, e) {
        this.Update(t)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [6, UE.UIText],
            [5, UE.UIItem],
            [1, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.bxt = new VisionFetterSuitItem_1.VisionFetterSuitItem(this.GetItem(5)), await this.bxt.Init(), this
            .bxt.SetActive(!0), this.SetUiActive(!0)
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(7))
    }
    Update(t) {
        this.Pe = t, this.Pe && (this.n9i(t), this.s9i(t), this.Dke(t), this.Hxt(t), this.a9i(t), this.h9i(t),
            this.l9i(t))
    }
    l9i(t) {
        t.NeedSimplyStateChangeAnimation && t.AnimationState && (this.SPe.StopSequenceByKey("Switch", !1, !0),
            this.SPe.PlayLevelSequenceByName("Switch"))
    }
    h9i(e) {
        if (this.r9i && e.AnimationState) {
            let t = void 0,
                i = !1;
            e.GreenActiveState && e.NewState && 0 < e.FetterId && (t = "Choose", i = !0), 0 < e.FetterId && !
                i && e.FetterData.ActiveState && (t = "Activate");
            var s = this.SPe.GetCurrentSequence();
            void 0 !== s && t !== s && this.SPe.StopSequenceByKey(s, !1, !0), void 0 !== t && (t !== s ? this
                    .SPe.PlayLevelSequenceByName(t) : this.SPe.ReplaySequenceByKey(t)), this.GetItem(10)
                ?.SetUIActive(e.GetNeedWarn() && !e.GetIsFetterData() && void 0 === t)
        } else this.GetItem(10)
            ?.SetUIActive(e.GetNeedWarn() && !e.GetIsFetterData())
    }
    s9i(t) {
        this.GetItem(0)
            .SetUIActive(t.NeedActiveState || t.GetNeedWarn())
    }
    n9i(t) {
        t.NeedActiveState ? this.GetItem(2)
            .SetUIActive(t.GreenActiveState) : t.GetNeedWarn() && this.GetItem(2)
            .SetUIActive(!1)
    }
    a9i(t) {
        t.GreenActiveState && !t.NewState && 0 < t.FetterId || t.GetNeedWarn() && !t.GetIsFetterData() || t
            .GreenActiveState && t.SkillConfig ? this.GetItem(1)
            .SetUIActive(!1) : this.GetItem(1)
            .SetUIActive(!0)
    }
    Hxt(e) {
        if (0 < e.FetterId) {
            this.GetItem(5)
                .SetUIActive(!0);
            var s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e.FetterGroupId);
            this.bxt.Update(s);
            let t = e.FetterData.ActiveFetterGroupNum > e.FetterData.NeedActiveNum ? e.FetterData
                .NeedActiveNum : e.FetterData.ActiveFetterGroupNum;
            e.EquipOverNeed && (t = e.FetterData.ActiveFetterGroupNum);
            s = StringUtils_1.StringUtils.Format("({0}/{1})", t.toString(), e.FetterData.NeedActiveNum
            .toString());
            let i = NORMALCOLOR;
            i = e.FetterData.ActiveState ? GREENCOLOR : GRAYCOLOR, this.GetText(9)
                .SetText(s), this.GetText(9)
                .SetColor(UE.Color.FromHex(i))
        } else this.GetItem(5)
            .SetUIActive(!1)
    }
    Dke(i) {
        if (!i.GetNeedWarn() || 0 < i.FetterId) {
            let t = ModelManager_1.ModelManager.PhantomBattleModel.GetIfSimpleState(1);
            if (t = !t, i.DoNotNeedCheckSimplyState && (t = !0), 0 < i.FetterId) {
                var e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomFetterById(i.FetterId),
                    s = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.Name) ?? "";
                if (this.GetText(4)
                    .SetText(s), t ? StringUtils_1.StringUtils.IsEmpty(e.SimplyEffectDesc) ? this.GetText(6)
                    .SetText("") : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e.SimplyEffectDesc) :
                    LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e.EffectDescription, ...e
                        .EffectDescriptionParam), this.GetText(4)
                    .SetUIActive(!0), this.GetText(6)
                    .SetUIActive(!0), i.GetNeedCheckChangeColor()) {
                    let t = NORMALCOLOR;
                    t = i.FetterData.ActiveState ? GREENCOLOR : GRAYCOLOR, this.GetText(4)
                        .SetColor(UE.Color.FromHex(t)), this.GetText(6)
                        .SetColor(UE.Color.FromHex(t))
                }
            } else if (i.SkillConfig)
                if (t ? StringUtils_1.StringUtils.IsEmpty(i.SkillConfig.SimplyDescription) ? this.GetText(6)
                    .SetText("") : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), i.SkillConfig
                        .SimplyDescription) : (s = ConfigManager_1.ConfigManager.PhantomBattleConfig
                        .GetPhantomSkillDescExBySkillIdAndQuality(i.SkillConfig.Id, i.Quality), LguiUtil_1
                        .LguiUtil.SetLocalTextNew(this.GetText(6), i.SkillConfig.DescriptionEx, ...s)), this
                    .GetItem(8)
                    .SetUIActive(!1), this.GetText(6)
                    .SetUIActive(!0), i.GetNeedCheckChangeColor()) {
                    let t = GRAYCOLOR;
                    i.IfMainPosition && (t = GREENCOLOR), this.GetText(6)
                        .SetColor(UE.Color.FromHex(t))
                }
        } else e = this.GetText(6), this.GetItem(8)
            .SetUIActive(!1), e.SetUIActive(!0), this.GetText(4)
            .SetUIActive(!1), e.SetColor(UE.Color.FromHex(GRAYCOLOR)), s = i.EquipSameMonster ?
            "SameVisionNoCountValue" : "OverNeedWarnText", LguiUtil_1.LguiUtil.SetLocalTextNew(e, s)
    }
    OnBeforeHide() {
        this.SPe.StopCurrentSequence()
    }
}
//# sourceMappingURL=VisionDetailDescComponent.js.map
