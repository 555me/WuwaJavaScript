"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewBattleCardComponent = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise"),
    Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    GlobalData_1 = require("../../../../../../GlobalData"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer"),
    LoadAsyncPromise_1 = require("../../../../../UiComponent/LoadAsyncPromise"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PhantomArenaCardTweenLogic_1 = require("../../../../Battle/Card/PhantomArenaCardTweenLogic"),
    PhantomArenaDefine_1 = require("../../../../Battle/PhantomArenaDefine"),
    CardComponentBase_1 = require("../../CardComponentBase"),
    CardElementItem_1 = require("../../Item/CardElementItem"),
    BattleCardEffectItem_1 = require("./BattleCardEffectItem"),
    BattleCardLoopEffectItem_1 = require("./BattleCardLoopEffectItem"),
    BattleCardSpineItem_1 = require("./BattleCardSpineItem");
class NewBattleCardComponent extends CardComponentBase_1.CardComponentBase {
    constructor() {
        super(...arguments), this.CardClickCallback = void 0, this.aho = void 0, this.Sequence = void 0, this
            .RootUiSequencePlayer = void 0, this.Data = void 0, this.LoopEffectItem = void 0, this.EffectItem =
            void 0, this.SpineItem = void 0, this.TweenLogic = void 0, this.HitLocationCurveX = void 0, this
            .HitLocationCurveY = void 0, this.Ui1 = t => {
                this.CardClickCallback(t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UITexture],
            [12, UE.UIText],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIText],
            [22, UE.UIItem],
            [23, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Ui1]
        ]
    }
    async InitElement() {
        this.aho = new CardElementItem_1.CardElementItem, await this.aho.CreateThenShowByActorAsync(this
            .GetItem(9)
            .GetOwner())
    }
    async Vxu() {
        this.LoopEffectItem = new BattleCardLoopEffectItem_1.BattleCardLoopEffectItem, this.LoopEffectItem
            .SetCardConfigId(this.Data.ConfigId), await this.LoopEffectItem.CreateThenShowByResourceIdAsync(
                "UiItem_SoundRemnantItemLoopEffect", this.GetItem(17))
    }
    async jxu() {
        this.EffectItem = new BattleCardEffectItem_1.BattleCardEffectItem, this.EffectItem.SetCardConfigId(this
            .Data.ConfigId), await this.EffectItem.CreateByResourceIdAsync("UiItem_SoundRemnantItemEffect",
            this.GetItem(13))
    }
    async OJm() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("Curve_CardHitX"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat, 102);
        this.HitLocationCurveX = await t.Promise
    }
    async GJm() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("Curve_CardHitY"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat, 102);
        this.HitLocationCurveY = await t.Promise
    }
    async OnBeforeStartAsync() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.GetItem(2)), await this.InitElement()
    }
    OnStart() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.GetItem(2)), this.GetItem(22)
            ?.SetUIActive(!1), this.TweenLogic = new PhantomArenaCardTweenLogic_1.PhantomArenaCardTweenLogic,
            this.TweenLogic.Init(this.GetItem(23))
    }
    OnBeforeDestroy() {
        this.Sequence.Clear(), this.TweenLogic.Destroy()
    }
    Phu(t, e, i) {
        var s = this.Data.GetFightValueByAttr(t),
            t = this.Data.ValueChangeTypeByBuff(t);
        0 === t ? e.SetText(s.toString()) : (i && this.RootUiSequencePlayer.PlaySequence(i), 1 === t ?
            LguiUtil_1.LguiUtil.SetLocalTextNew(e, "PhantomBattle_1101", s) : LguiUtil_1.LguiUtil
            .SetLocalTextNew(e, "PhantomBattle_1102", s))
    }
    mU1() {
        var t = this.GetText(1);
        this.Phu(Protocol_1.Aki.Protocol.GC1.Proto_AttackAbility, t, "NumUpChange")
    }
    fU1() {
        var t = this.GetText(3);
        this.Phu(Protocol_1.Aki.Protocol.GC1.Proto_LifeAbility, t, "NumDownChange")
    }
    RGt() {
        var t = this.GetText(4);
        this.Phu(Protocol_1.Aki.Protocol.GC1.Proto_CostAbility, t, "NumDamageChange")
    }
    Hxt() {
        var t;
        this.Data.IsInFight && this.Data.HasClickActiveSkill || 0 === (t = ConfigManager_1.ConfigManager
                .PhantomArenaConfig.GetPhantomBattleCardConfig(this.Data.ConfigId)
                .Element) ? this.GetItem(8)
            ?.SetUIActive(!1) : (this.GetItem(8)
                ?.SetUIActive(!0), this.aho.Refresh(t))
    }
    sbi() {
        this.GetItem(15)
            ?.SetUIActive(!this.Data.IsFourCost), this.GetItem(16)
            ?.SetUIActive(this.Data.IsFourCost)
    }
    sqi() {
        var t = this.Data.IsField;
        this.GetItem(10)
            ?.SetUIActive(!t), t || this.adu()
    }
    adu() {
        this.GetItem(5)
            ?.SetUIActive(this.Data.UseCost >= PhantomArenaDefine_1.COST_ONE), this.GetItem(6)
            ?.SetUIActive(this.Data.UseCost >= PhantomArenaDefine_1.COST_THREE), this.GetItem(7)
            ?.SetUIActive(this.Data.UseCost >= PhantomArenaDefine_1.COST_THREE)
    }
    hPu() {
        var t = this.Data.IsNormal;
        this.GetItem(18)
            ?.SetUIActive(t), t && (this.mU1(), this.fU1(), this.RGt())
    }
    Mqm() {
        var t = this.Data.IsField;
        this.GetItem(19)
            ?.SetUIActive(t)
    }
    Eqm() {
        var t = this.Data.IsTool;
        this.GetItem(20)
            ?.SetUIActive(t), t && this.GetText(21)
            ?.SetText(this.Data.Durable.toString())
    }
    async u_u() {
        var t, e = this.GetTexture(11);
        this.SpineItem ? (e.SetUIActive(!1), await this.SpineItem.RefreshSpineById(this.Data.ConfigId)) : (e
            .SetUIActive(!0), t = ConfigManager_1.ConfigManager.PhantomArenaConfig
            .GetPhantomBattleCardConfig(this.Data.ConfigId), await this.SetTextureAsync(t.CardFaceTexture,
                e))
    }
    hdu() {
        var t = this.Data.EvolveNum;
        this.GetItem(22)
            ?.SetUIActive(0 !== t)
    }
    SetCardData(t) {
        this.Data = t
    }
    async InitEffect() {
        this.Data.IsFourCost && await Promise.all([this.Vxu(), this.jxu()]), await Promise.all([this.OJm(), this
            .GJm()
        ])
    }
    async InitSpine() {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.Data.ConfigId);
        StringUtils_1.StringUtils.IsBlank(t.SpineAtlas) || StringUtils_1.StringUtils.IsBlank(t.SpineSkeleton) ||
            (this.SpineItem = new BattleCardSpineItem_1.BattleCardSpineItem, this.SpineItem.SetCardConfigId(this
                .Data.ConfigId), await this.SpineItem.CreateThenShowByResourceIdAsync(
                "UiItem_SoundRemnantItemSpine", this.GetItem(17)))
    }
    SetDebugText() {
        var t, e = this.GetText(12);
        GlobalData_1.GlobalData.IsPlayInEditor ? (t = ConfigManager_1.ConfigManager.PhantomArenaConfig
            .GetPhantomBattleCardConfig(this.Data.ConfigId), e.SetUIActive(!0), e.SetText(`卡牌ID:  ${this.Data.CardId}
配置ID:  ${this.Data.ConfigId}
进化次数:  ${this.Data.EvolveNum}
被动技能Id:  ${t.PassiveSkillId}
主动技能Id:  ${t.ActiveSkillId}
卡牌因子:  ${[...t.CardFactorId,...this.Data.ExtraFactors]}
实体配置Id:  ${t.EntityConfigId}
卡牌上阵倾向:  ` + t.SlotTendency)) : e.SetUIActive(!1)
    }
    PlaySpineAnim(t, e) {
        this.SpineItem?.PlaySpineAnim(t, e)
    }
    Refresh(t) {
        this.RefreshAsync(t)
    }
    async RefreshAsync(t) {
        this.Data = t, this.Hxt(), this.sbi(), this.SetDebugText(), this.sqi(), this.hPu(), this.Mqm(), this
            .Eqm(), this.hdu(), await Promise.all([this.u_u(), this.LoopEffectItem?.RefreshEffectById(t
                .ConfigId), this.EffectItem?.RefreshEffectById(t.ConfigId)])
    }
    GetCardToggle() {
        return this.GetExtendToggle(0)
    }
    GetTweenItem() {
        return this.GetItem(14)
    }
    PlaySequence(t) {
        this.Sequence.IsSequenceInPlaying(t) || (this.Sequence.StopPrevSequence(!1, !0), this.Sequence
            .PlaySequencePurely(t))
    }
    PlayEffect() {
        this.EffectItem?.PlayStartEffect()
    }
    async PlayHitEffect(t) {
        const e = new CustomPromise_1.CustomPromise;
        var i = {
            StartCallback: () => {
                this.GetItem(23)
                    ?.SetUIActive(!0)
            },
            CompleteCallback: () => {
                this.GetItem(23)
                    ?.SetUIActive(!1), e.SetResult()
            },
            LocationCurveX: this.HitLocationCurveX,
            LocationCurveY: this.HitLocationCurveY
        };
        this.TweenLogic.PlayLocationByItem(this.GetRootItem(), t, i), await e.Promise
    }
}
exports.NewBattleCardComponent = NewBattleCardComponent;
//# sourceMappingURL=NewBattleCardComponent.js.map
