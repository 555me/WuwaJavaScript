"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionRecommendFetterItem = exports.VisionMainFetterSuitItem = exports.MainPhantomContent = exports.AttrContent = exports.VisionEquipmentRecommendItem = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
PhantomBattleDefine_1 = require("../../PhantomBattle/PhantomBattleDefine");
VisionRecommendModel_1 = require("../../PhantomBattle/VisionRecommendModel");
VisionEquipmentRecommendFetterGroupView_1 = require("./VisionEquipmentRecommendFetterGroupView");
VisionNewRecommendFetterItem_1 = require("./VisionNewRecommend/VisionNewRecommendFetterItem");
VisionRecommendBranchFetterItem_1 = require("./VisionRecommendBranchFetterItem");
CALABASH_LOW_LEVEL = 2;
costLabelTextIdMap = new Map([[4, "PhantomRecommend_4Cost"], [3, "PhantomRecommend_3Cost"], [1, "PhantomRecommend_1Cost"]]);
class VisionEquipmentRecommendItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Icc = void 0;
        this.Kty = void 0;
        this.Qty = void 0;
        this.Oo_ = new Array;
        this.Go_ = new Array;
        this.Iam = void 0;
        this.Fo_ = new Array;
        this.No_ = new Array;
        this.Tam = [];
        this.bam = void 0;
        this.Xty = void 0;
        this.Yty = void 0;
        this.zty = void 0;
        this.uDS = 0;
        this.O5t = 0;
        this.ko_ = 0;
        this.CurrentPlanInfo = void 0;
        this.Jty = !1;
        this.Ho_ = void 0;
        this.OnDeselectMainPhantomCallback = void 0;
        this.OnMainPhantomFilterChanged = void 0;
        this.OnPlanChangedCallback = void 0;
        this.OnSelectAllCallback = void 0;
        this.$pt = void 0;
        this.Zty = () =>
        {
            var t = new VisionRecommendBranchFetterItem_1.VisionRecommendBranchFetterItem;
            return t.OnSelectedCallback = this.eiy;
            t.SetRoldId(this.ko_), t
        };
        this.tiy = () =>
        {
            var t = new VisionRecommendBranchFetterItem_1.VisionRecommendBranchFetterItem;
            return t.OnSelectedCallback = this.iiy;
            t.SetRoldId(this.ko_), t
        };
        this.eiy = t =>
        {
            var i = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleSystemFetterRecommendList(this.ko_)?.[t];
            i && (this.Qty?.DeselectCurrentGridProxy(); this.Kty?.SelectGridProxy(t); this.riy(i); this.$pt?.StopPlayingSequence(); this.$pt?.PlayOrReplaySequenceByName("Switch"))
        };
        this.iiy = t =>
        {
            var i = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleUsageFetterRecommendList(this.ko_)?.[t];
            i && (this.Kty?.DeselectCurrentGridProxy(); this.Qty?.SelectGridProxy(t); this.riy(i); this.$pt?.StopPlayingSequence(); this.$pt?.PlayOrReplaySequenceByName("Switch"))
        };
        this.OnSelectAllBtnClick = t =>
        {
            var i = this.GetCurrentPlanFetterGroupIds();
            0 === t ? (this.Oo_.length = 0; this.Go_.length = 0; this.Iam = void 0; this.OnSelectAllCallback?.(i, !1)) : this.OnSelectAllCallback?.(i, !0);
            this.g_m(this.ko_);
            this.Wo_()
        };
        this.OnMainAttrSelectAllBtnClick = t =>
        {
            if (this.Oo_.length = 0; 1 === t)
                for (const e of this.Fo_)
                {
                    var i = new VisionRecommendModel_1.VisionSelectRecommendData;
                    i.AttrId = e.AttrId;
                    i.AddType = e.AddType;
                    this.Oo_.push(i)
                }
            this.Wo_()
        };
        this.OnSubAttrSelectAllBtnClick = t =>
        {
            if (this.Go_.length = 0; 1 === t)
                for (const e of this.No_)
                {
                    var i = new VisionRecommendModel_1.VisionSelectRecommendData;
                    i.AttrId = e.AttrId;
                    i.AddType = e.AddType;
                    this.Go_.push(i)
                }
            this.Wo_()
        };
        this.oiy = () => new CostDistributionItem;
        this.Ram = t =>
        {
            var i;
            this.Iam && t.Info.GetMonsterId() === this.Iam.MonsterId && t.Info.GetFetterGroupId() === this.Iam.FetterGroupId ? (this.niy(t, !0); this.ClearSelectMainPhantom()) : ((i = new VisionRecommendModel_1.VisionMainSelectPhantomData).MonsterId = t.Info.GetMonsterId(); i.FetterGroupId = t.Info.GetFetterGroupId(); this.Iam = i; this.g_m(this.ko_); this.Wo_(); this.niy(t, !1))
        };
        this.Qo_ = s =>
        {
            if (1 === s.Type)
            {
                let i = !1;
                e = -1;
                for (let t = 0; t < this.Oo_.length; t++)
                    if (this.Oo_[t].AttrId === s.AttrId && this.Oo_[t].AddType === s.AddType)
                    {
                        i = !0;
                        e = t;
                        break
                    } i ? this.Oo_.splice(e, 1) : ((t = new VisionRecommendModel_1.VisionSelectRecommendData).AttrId = s.AttrId; t.AddType = s.AddType; this.Oo_.push(t))
            }
            else
            {
                let i = !1;
                e = -1;
                for (let t = 0; t < this.Go_.length; t++)
                    if (this.Go_[t].AttrId === s.AttrId && this.Go_[t].AddType === s.AddType)
                    {
                        i = !0;
                        e = t;
                        break
                    } var t;
                i ? this.Go_.splice(e, 1) : ((t = new VisionRecommendModel_1.VisionSelectRecommendData).AttrId = s.AttrId; t.AddType = s.AddType; this.Go_.push(t))
            }
            this.Wo_()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UILayoutBase], [1, UE.UIItem], [2, UE.UILayoutBase], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIText], [9, UE.UILayoutBase], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIScrollViewWithScrollbarComponent]]
    }
    async OnBeforeStartAsync()
    {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem().GetAttachUIChild(0));
        this.siy();
        this.zty = new GenericLayout_1.GenericLayout(this.GetLayoutBase(9); this.oiy; this.GetItem(10)?.GetOwner());
        this.Icc = new VisionEquipmentRecommendItemTop;
        this.bam = new MainRecommendPhantom;
        this.Xty = new MainRecommendAttr;
        this.Yty = new SubRecommendAttr;
        this.Icc.OnToggleClickCallback = this.OnSelectAllBtnClick;
        this.Xty.OnToggleAllCallback = this.OnMainAttrSelectAllBtnClick;
        this.Yty.OnToggleAllCallback = this.OnSubAttrSelectAllBtnClick, await Promise.all([this.Icc.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
this.bam.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
this.Xty.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
this.Yty.CreateThenShowByActorAsync(this.GetItem(7).GetOwner())])
    }
    siy()
    {
        this.Kty = new GenericLayout_1.GenericLayout(this.GetLayoutBase(0); this.Zty; this.GetItem(1)?.GetOwner());
        this.Qty = new GenericLayout_1.GenericLayout(this.GetLayoutBase(2); this.tiy; this.GetItem(3)?.GetOwner())
    }
    riy(t)
    {
        var i = 0 === t.GetUsage();
        this.SetCurrentPlan(t, i)
    }
    OnBeforeDestroy()
    {
        ModelManager_1.ModelManager.VisionRecommendModel.CurrentSelectMainAttrArray = [];
        ModelManager_1.ModelManager.VisionRecommendModel.CurrentSelectSubAttrArray = [];
        ModelManager_1.ModelManager.VisionRecommendModel.CurrentMainPhantom = void 0
    }
    BindOnChangeAttrCallBack(t)
    {
        this.Ho_ = t
    }
    ChangeCost(t, i)
    {
        this.ko_ = i;
        this.uDS = t;
        this.g_m(i);
        t = this.CurrentPlanInfo ?? this.MatchDefaultPlan(i);
        t && (t === this.CurrentPlanInfo ? this.Wo_() : this.aiy(t))
    }
    aiy(t)
    {
        var i = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleSystemFetterRecommendList(this.ko_);
        i = (this.GetItem(11)?.SetUIActive(!0); this.Kty?.RefreshByData(i, () =>
        {
            this.Kty?.SelectGridProxyByKey(t, !0)
        }), ModelManager_1.ModelManager.VisionRecommendModel.GetRoleUsageFetterRecommendList(this.ko_));
        i && 0 < i.length ? (this.GetItem(12)?.SetUIActive(!0); this.Qty?.RefreshByData(i, () =>
        {
            this.Qty?.SelectGridProxyByKey(t, !0)
        })) : this.GetItem(12)?.SetUIActive(!1)
    }
    SetCurrentPlan(t, i)
    {
        var e = this.CurrentPlanInfo === t;
        this.CurrentPlanInfo = t;
        this.Jty = i, e || (this.Oo_.length = 0; this.Go_.length = 0; this.Iam = void 0);
        this.hiy();
        this.g_m(this.ko_);
        this.Wo_();
        this.OnPlanChangedCallback?.(this.CurrentPlanInfo)
    }
    hiy()
    {
        this.Icc?.Refresh(this.CurrentPlanInfo.BuildFetterItemDataList())
    }
    MatchDefaultPlan(i)
    {
        var e = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleFetterRecommendInfo(i);
        if (e)
        {
            var s = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleSystemFetterRecommendList(i);
            const r = this.liy(i);
            let t = void 0;
            if (0 === r) t = s[0];
            else
            {
                e = e.filter(t => t.GetRecommendFetterGroupId() === r);
                if (0 === e.length) t = s[0];
                else
                {
                    const h = this._iy(i);
                    t = (t = (t = e.find(t =>
                    {
                        var i = t.GetRecommendFetterGroupId();
                        t = t.GetSpecialFetterSubGroupId();
                        return h.includes(i) && (0 === t || h.includes(t))
                    })) || e.find(t => 0 === t.GetUsage())) || e.sort((t, i) => i.GetUsage() - t.GetUsage())[0]
                }
            }
            return t
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 88, "recommendList is null")
    }
    liy(t)
    {
        var i;
        e = this._iy(t);
        return 0 === e.length ? 0 : 1 === e.length ? e[0] : 2 === e.length && (i = this.uiy(t, e[0])) !== (t = this.uiy(t, e[1])) ? t < i ? e[0] : e[1] : 0
    }
    _iy(t)
    {
        t = ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(t);
        if (!t) return [];
        var i;
        t = t.GetIncrIdList();
        e = new Map;
        for (const a of t) 0 !== a && (i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(a)) && (i = i.GetFetterGroupId(), e.set(i, (e.get(i) ?? 0) + 1));
        var s, r;
        h = [];
        for ([s, r] of e)
        {
            var n = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(s);
            if (n && n.FetterMap)
                for (var [o] of n.FetterMap)
                    if (r >= o)
                    {
                        h.push(s);
                        break
                    }
        }
        return h
    }
    uiy(t, i)
    {
        var e;
        t = ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(t);
        if (!t) return 0;
        let s = 0;
        for (const r of t.GetIncrIdList()) 0 !== r && ((e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(r)) && e.GetFetterGroupId() === i) && s++;
        return s
    }
    GetCurrentPlanFetterGroupIds()
    {
        return this.CurrentPlanInfo?.BuildFetterList() ?? []
    }
    RefreshSelectAllToggleState(t)
    {
        if (this.Icc && this.CurrentPlanInfo)
        {
            var i = this.GetCurrentPlanFetterGroupIds();
            if (0 === i.length) this.Icc.SetToggleState(0);
            else
            {
                t = [...t].sort((t, i) => t - i);
                const e = [...i].sort((t, i) => t - i);
                i = t.length === e.length && t.every((t, i) => t === e[i]);
                this.Icc.SetToggleState(i ? 1 : 0)
            }
        }
        else this.Icc?.SetToggleState(0)
    }
    ZPy()
    {
        return 0 < this.Fo_.length && this.Oo_.length === this.Fo_.length
    }
    qJy()
    {
        return 0 < this.No_.length && this.Go_.length === this.No_.length
    }
    CheckAndUpdateMainPhantomByFilter(i, e)
    {
        if (this.Iam)
        {
            var s = this.Iam.FetterGroupId;
            i = 0 === i.length || i.includes(s);
            let t = !0;
            0 < e.length && (s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(this.Iam.MonsterId)) && 0 < s.length && (s = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterInfoConfig(ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashDevelopRewardByMonsterId(this.Iam.MonsterId).MonsterInfoId)) && (t = e.includes(s.Name)), i && t || (this.Iam = void 0; this.g_m(this.ko_); this.Wo_())
        }
    }
    g_m(t)
    {
        let i = this.uDS;
        this.Iam && (e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(this.Iam.MonsterId)[0].Rarity; i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRareConfig(e).Cost);
        this.O5t = i;
        var e = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleCostAttrRecommendInfo(t, i);
        if (e)
        {
            var s = e.GetMainAttrRecommendInfo();
            for (let i = this.Oo_.length - 1; 0 <= i; i--)
            {
                let t = !1;
                for (const h of s)
                    if (h.GetAttrId() === this.Oo_[i].AttrId && h.GetAddType() === this.Oo_[i].AddType)
                    {
                        t = !0;
                        break
                    } t || this.Oo_.splice(i, 1)
            }
        }
        var r = this.ciy();
        if (r)
            for (let i = this.Go_.length - 1; 0 <= i; i--)
            {
                let t = !1;
                for (const n of r)
                    if (n.GetAttrId() === this.Go_[i].AttrId && n.GetAddType() === this.Go_[i].AddType)
                    {
                        t = !0;
                        break
                    } t || this.Go_.splice(i, 1)
            }
    }
    Wo_()
    {
        this.diy();
        this.miy();
        this.giy(), void 0 !== this.Ho_ && this.Ho_()
    }
    diy()
    {
        this.bam?.SetUiActive(!0);
        ModelManager_1.ModelManager.VisionRecommendModel.CurrentMainPhantom = this.Iam;
        var t = this.CurrentPlanInfo?.GetMainPhantomList().slice(0, 2) ?? [];
        this.Tam.length = 0;
        for (const e of t)
        {
            var i = {
                Info: e,
                CurrentSelectMainPhantom: this.Iam,
                OnMainPhantomCallBack: this.Ram
            };
            this.Tam.push(i)
        }
        this.bam?.Refresh(this.Tam)
    }
    miy()
    {
        ModelManager_1.ModelManager.VisionRecommendModel.CurrentSelectMainAttrArray = this.Oo_;
        ModelManager_1.ModelManager.VisionRecommendModel.CurrentSelectSubAttrArray = this.Go_;
        0 === this.O5t ? this.fiy() : this.Ciy(this.O5t);
        this.Xty?.SetToggleAllState(this.ZPy());
        this.piy();
        this.Yty?.SetToggleAllState(this.qJy())
    }
    fiy()
    {
        this.Fo_.length = 0;
        var t = [4, 3, 1].map(t => this.eDy(t, !0, 1));
        this.Xty?.Refresh(t)
    }
    Ciy(t)
    {
        this.Fo_.length = 0;
        this.Xty?.Refresh([this.eDy(t, !0)])
    }
    eDy(t, i, e)
    {
        var s = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleMainAttrRecommendListByPlan(this.ko_, t; this.Jty);
        r = [];
        if (0 < s.length)
        {
            s = [...s].sort((t, i) => i.GetUsage() - t.GetUsage());
            for (const n of void 0 !== e ? s.slice(0, e) : s)
            {
                var h = new RecommendItemData;
                h.AttrId = n.GetAttrId();
                h.AddType = n.GetAddType();
                h.CurrentSelectArray = this.Oo_;
                h.UsageText = i ? n.GetUsageText() : "";
                h.Type = 1;
                h.OnSelectCallBack = this.Qo_, r.push(h);
                this.Fo_.push(h)
            }
        }
        return {
            CostLabel: costLabelTextIdMap.get(t),
            Items: r
        }
    }
    ciy()
    {
        if (0 !== this.O5t) return t = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleCostAttrRecommendInfo(this.ko_; this.O5t);
        this.Jty ? t?.GetOfficialSubAttrRecommendInfo() : t?.GetUsageSubAttrRecommendInfo();
        var t = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleAllAttrRecommendInfo(this.ko_);
        if (t)
            for (var [, i] of t)
            {
                i = this.Jty ? i.GetOfficialSubAttrRecommendInfo() : i.GetUsageSubAttrRecommendInfo();
                if (0 < i.length) return i
            }
    }
    piy()
    {
        var t = this.ciy();
        if (t && 0 !== t.length)
        {
            this.No_.length = 0;
            for (const e of t)
            {
                var i = new RecommendItemData;
                i.AttrId = e.GetAttrId();
                i.AddType = e.GetAddType();
                i.CurrentSelectArray = this.Go_;
                i.UsageText = e.GetUsageText();
                i.Type = 2;
                i.OnSelectCallBack = this.Qo_;
                this.No_.push(i)
            }
        }
        else this.No_.length = 0;
        this.Yty?.Refresh(this.No_)
    }
    giy()
    {
        var t = this.viy();
        t = (this.GetText(8)?.SetText(t.toString()); this.yiy(t));
        this.zty?.RefreshByData(t)
    }
    viy()
    {
        if (this.Iam) return this.Siy(this.Iam.MonsterId);
        var t = ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(this.ko_);
        if (t)
        {
            t = t.GetIncrIdList();
            if (0 < t.length && 0 !== t[0])
            {
                var i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(t[0]);
                if (i)
                {
                    var e = i.GetMonsterId();
                    s = i.GetFetterGroupId();
                    for (const h of this.Tam)
                        if (h.Info.GetMonsterId() === e && h.Info.GetFetterGroupId() === s) return i.GetCost()
                }
            }
        }
        var r = this.CurrentPlanInfo?.GetMainPhantomList() ?? [];
        if (0 < r.length)
        {
            let i = r[0];
            for (let t = 1; t < r.length; t++) r[t].GetUsage() > i.GetUsage() && (i = r[t]);
            return this.Siy(i.GetMonsterId())
        }
        return 0
    }
    yiy(t)
    {
        var i = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
        e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetVisionRecommendRuleLevel();
        return i < CALABASH_LOW_LEVEL ? 1 !== t ? [1, 1, 1, 1] : [...PhantomBattleDefine_1.costListRecommendLowLevel.slice(0, 1), 1, 1, 1] : i < e ? (e = (i = [...PhantomBattleDefine_1.costListRecommendLowLevel]).indexOf(t), i.splice(0 <= e ? e : i.length - 1, 1), i.sort((t, i) => i - t), i) : this.Miy(t)
    }
    Miy(t)
    {
        if (!this.CurrentPlanInfo) return [];
        var i = this.CurrentPlanInfo.GetCostCombinations();
        if (0 === i.length) return [];
        let e = -1;
        s = [];
        for (const n of i)
        {
            var r;
            h = n.Costs.indexOf(t);
            h < 0 || n.Usage > e && (e = n.Usage, (r = [...n.Costs]).splice(h, 1); s = r)
        }
        return s
    }
    Siy(t)
    {
        t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(t);
        if (t && 0 < t.length)
        {
            t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRareConfig(t[0].Rarity);
            if (t) return t.Cost
        }
        return 0
    }
    niy(i, e)
    {
        if (this.OnMainPhantomFilterChanged)
        {
            let t = 0;
            var s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(i.Info.GetMonsterId());
            s && 0 < s.length && (s = s[0].Rarity; s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRareConfig(s)) && (t = s.Cost);
            this.OnMainPhantomFilterChanged(
            {
                MonsterId: i.Info.GetMonsterId(),
                FetterGroupId: i.Info.GetFetterGroupId(),
                Cost: t,
                IsDeselect: e
            })
        }
    }
    ClearSelectMainPhantom(t = !0)
    {
        let i = !1;
        this.Iam && (this.Iam = void 0; i = !0);
        this.g_m(this.ko_), i && t ? this.OnDeselectMainPhantomCallback?.() : this.Wo_()
    }
    OnAfterShow()
    {
        this.GetScrollViewWithScrollbar(13)?.SetScrollProgress(0);
        this.$pt?.StopPlayingSequence();
        this.$pt?.PlayLevelSequenceByName("Open")
    }
    async OnBeforeHideAsync()
    {
        await this.$pt?.PlaySequenceAsync("Dismiss", new CustomPromise_1.CustomPromise)
    }
}
exports.VisionEquipmentRecommendItem = VisionEquipmentRecommendItem;
class RecommendItemData
{
    constructor()
    {
        this.AttrId = 0;
        this.AddType = 0;
        this.CurrentSelectArray = new Array;
        this.UsageText = "";
        this.Type = 0;
        this.OnSelectCallBack = void 0
    }
}
class SubRecommendAttr extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.eGe = void 0;
        this.OnToggleAllCallback = void 0;
        this.sGe = () =>
        {
            return new AttrContent
        };
        this.tDy = t =>
        {
            this.OnToggleAllCallback?.(t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIVerticalLayout], [1, UE.UIItem], [2, UE.UIExtendToggle]];
        this.BtnBindInfo = [[2;
this.tDy]]
    }
    OnStart()
    {
        this.eGe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0); this.sGe)
    }
    SetToggleAllState(t)
    {
        this.GetExtendToggle(2)?.SetToggleState(t ? 1 : 0, !1)
    }
    Refresh(t)
    {
        this.eGe?.RefreshByData(t)
    }
}
class MainRecommendPhantom extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.eGe = void 0;
        this.sGe = () =>
        {
            return new MainPhantomContent
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIVerticalLayout], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.eGe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0); this.sGe)
    }
    Refresh(t)
    {
        this.eGe?.RefreshByData(t)
    }
}
class MainRecommendAttr extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.eGe = void 0;
        this.OnToggleAllCallback = void 0;
        this.sGe = () =>
        {
            return new MainRecommendAttrItem
        };
        this.tDy = t =>
        {
            this.OnToggleAllCallback?.(t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIVerticalLayout], [1, UE.UIItem], [2, UE.UIExtendToggle]];
        this.BtnBindInfo = [[2;
this.tDy]]
    }
    OnStart()
    {
        this.eGe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0); this.sGe; this.GetItem(1).GetOwner())
    }
    SetToggleAllState(t)
    {
        this.GetExtendToggle(2)?.SetToggleState(t ? 1 : 0, !1)
    }
    Refresh(t)
    {
        this.eGe?.RefreshByData(t)
    }
}
class MainRecommendAttrItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.eGe = void 0;
        this.sGe = () =>
        {
            return new AttrContent
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIVerticalLayout], [2, UE.UIItem], [3, UE.UIItem]]
    }
    OnStart()
    {
        this.eGe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1); this.sGe; this.GetItem(2).GetOwner())
    }
    Refresh(t, i, e)
    {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(0), t.CostLabel);
        this.eGe?.RefreshByData(t.Items);
        this.GetItem(3)?.SetUIActive(0 === t.Items.length)
    }
}
class AttrContent extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.$8i = void 0;
        this.OnClickTogOption = () =>
        {
            void 0 !== this.$8i && void 0 !== this.$8i.OnSelectCallBack && this.$8i.OnSelectCallBack(this.$8i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText]];
        this.BtnBindInfo = [[0;
this.OnClickTogOption]]
    }
    Refresh(t, i, e)
    {
        this.$8i = t;
        this.GetExtendToggle(0).RootUIComp.SetUIActive(!0);
        this.GetTexture(1).SetUIActive(!0);
        var s = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexInfo(t.AttrId);
        r = (this.SetTextureByPath(s.Icon; this.GetTexture(1)); 2 === this.$8i.AddType);
        r = r && "" !== s.AnotherName ? s.AnotherName : s.Name;
        this.GetText(2).ShowTextNew(r);
        this.GetText(3).SetText(t.UsageText);
        let h = !1;
        for (const n of t.CurrentSelectArray)
            if (n.AttrId === t.AttrId && n.AddType === t.AddType)
            {
                h = !0;
                break
            } s = h ? 1 : 0;
        this.GetExtendToggle(0).SetToggleState(s)
    }
}
exports.AttrContent = AttrContent;
class MainPhantomContent extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.$8i = void 0;
        this.wam = void 0;
        this.OnClickTogOption = () =>
        {
            void 0 !== this.$8i && void 0 !== this.$8i.OnMainPhantomCallBack && this.$8i.OnMainPhantomCallBack(this.$8i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIText]];
        this.BtnBindInfo = [[0;
this.OnClickTogOption]]
    }
    async OnBeforeStartAsync()
    {
        this.wam = new VisionMainFetterSuitItem(this.GetItem(4)), await this.wam.Init()
    }
    OnStart()
    {
        this.GetItem(5).SetUIActive(!1);
        this.GetItem(4).SetUIActive(!0)
    }
    Refresh(t, i, e)
    {
        this.$8i = t;
        var s = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashDevelopRewardByMonsterId(t.Info.GetMonsterId());
        s = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterInfoConfig(s.MonsterInfoId);
        s = (s && (this.SetTextureByPath(s.Icon; this.GetTexture(1)); s = s.Name; this.GetText(2).ShowTextNew(s)), ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(t.Info.GetFetterGroupId()));
        this.wam?.Refresh(s);
        this.GetText(3)?.SetText(t.Info.GetUsageText());
        let r = !1;
        s = t.CurrentSelectMainPhantom;
        s && s.MonsterId === t.Info.GetMonsterId() && s.FetterGroupId === t.Info.GetFetterGroupId() && (r = !0);
        this.GetExtendToggle(0).SetToggleState(r ? 1 : 0)
    }
}
exports.MainPhantomContent = MainPhantomContent;
class VisionMainFetterSuitItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor(t)
    {
        super();
        this.wqe = void 0;
        this.wqe = t
    }
    async Init()
    {
        await this.CreateByActorAsync(this.wqe.GetOwner())
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UITexture]]
    }
    Update(t)
    {
        let i = "";
        e = "";
        e = t ? (i = t.FetterElementColor, t.FetterElementPath) : (i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetVisionFetterDefaultColor(), ConfigManager_1.ConfigManager.PhantomBattleConfig.GetVisionFetterDefaultTexture());
        t = UE.Color.FromHex(i);
        this.GetSprite(0).SetColor(t);
        this.SetTextureByPath(e; this.GetTexture(1));
        t = this.GetTexture(1);
        t?.SetWidth(100), t?.SetHeight(100), t?.SetAnchorOffset(new UE.Vector2D(0, 0))
    }
    Refresh(t)
    {
        t ? this.Update(t) : this.Update(void 0)
    }
}
exports.VisionMainFetterSuitItem = VisionMainFetterSuitItem;
class VisionEquipmentRecommendItemTop extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.eGe = void 0;
        this.OnToggleClickCallback = void 0;
        this.kqe = t =>
        {
            this.OnToggleClickCallback?.(t)
        };
        this.NDo = () =>
        {
            return new VisionNewRecommendFetterItem_1.FetterIconItem
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UILayoutBase]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    SetToggleState(t)
    {
        this.GetExtendToggle(0)?.SetToggleState(t, !1)
    }
    OnStart()
    {
        this.eGe = new GenericLayout_1.GenericLayout(this.GetLayoutBase(1); this.NDo)
    }
    Refresh(t)
    {
        this.eGe?.RefreshByData(t)
    }
}
class CostDistributionItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    Refresh(t, i, e)
    {
        this.GetText(0)?.SetText(t.toString())
    }
}
class VisionRecommendFetterItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Eiy = void 0;
        this.OnSelectedCallback = void 0;
        this.N8e = t =>
        {
            1 === t && this.OnSelectedCallback?.(this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIText]];
        this.BtnBindInfo = [[0;
this.N8e]]
    }
    async OnBeforeStartAsync()
    {
        this.Eiy = new VisionEquipmentRecommendFetterGroupView_1.VisionEquipmentRecommendFetterGroupView, await this.Eiy.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())
    }
    OnStart()
    {
        var t = this.GetExtendToggle(0);
        t?.SetToggleState(0);
        t.bLockStateOnSelect = !0
    }
    Refresh(t, i, e)
    {
        this.Eiy?.Refresh(t.BuildFetterList());
        this.Iiy(t.GetUsageText())
    }
    Iiy(t)
    {
        this.GetText(2)?.SetText(t)
    }
    OnSelected(t)
    {
        this.EUt(!0, t)
    }
    OnDeselected(t)
    {
        this.EUt(!1, t)
    }
    EUt(t, i)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(t ? 1 : 0, i)
    }
    GetKey(t, i)
    {
        return t
    }
}
exports.VisionRecommendFetterItem = VisionRecommendFetterItem;
//# sourceMappingURL=VisionEquipmentRecommendItem.js.map
