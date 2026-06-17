"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CalabashLevelUpTabView = exports.CalabashAttributeContentItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
ConditionGroupById_1 = require("../../../../../Core/Define/ConfigQuery/ConditionGroupById");
PropRewardConfById_1 = require("../../../../../Core/Define/ConfigQuery/PropRewardConfById");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase");
FormationAttributeController_1 = require("../../../Abilities/FormationAttributeController");
AutoAttachItem_1 = require("../../../AutoAttach/AutoAttachItem");
NoCircleAttachView_1 = require("../../../AutoAttach/NoCircleAttachView");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
RoleDefine_1 = require("../../../RoleUi/RoleDefine");
RoleLevelUpSuccessController_1 = require("../../../RoleUi/RoleLevel/RoleLevelUpSuccessController");
LoadAsyncPromise_1 = require("../../../UiComponent/LoadAsyncPromise");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
CalabashController_1 = require("../../CalabashController");
CalabashLevelUpRewardItemGrid_1 = require("./CalabashLevelUpRewardItemGrid");
class CalabashGridData
{

    constructor()
    {

        this.Level = 0;
        this.OverFlowExp = 0;
        this.LimitExp = 0;
        this.MaxExp = 0;
        this.IsMaxLevel = !1;
        this.HasOverFlowExpReach = !1
    }
}
class CalabashGrid extends AutoAttachItem_1.AutoAttachItem
{

    constructor()
    {

        super(...arguments);
        this.ButtonFunction = void 0;
        this.CheckToggleCanClick = void 0;
        this.ItemCurve = void 0;
        this.TLp = !1;
        this.UHl = () => !this.CheckToggleCanClick || this.CheckToggleCanClick();
        this.Xpt = () =>
        {

            this.ButtonFunction?.(this.CurrentShowItemIndex)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UISprite], [7, UE.UISprite], [8, UE.UIItem], [9, UE.UIExtendToggle], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem]];
        this.BtnBindInfo = [[9;
this.Xpt]]
    }
    OnStart()
    {

        this.GetExtendToggle(9)?.CanExecuteChange.Bind(this.UHl)
    }
    OnRefreshItem(t)
    {

        var e = t.Level;
        i = ModelManager_1.ModelManager.CalabashModel.GetReceiveRewardStateByLevel(e);
        a = e <= ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
        r = (this.TLp = a; this.GetItem(4).SetUIActive(2 === i); this.GetItem(8).SetUIActive(3 === i), t.IsMaxLevel ? this.GetItem(5).SetUIActive(!1) : (this.GetItem(5).SetUIActive(!0); i = t.MaxExp; r = t.OverFlowExp; this.GetSprite(6).SetFillAmount(r / i); this.GetSprite(7).SetFillAmount(t.LimitExp / i)); this.GetCurrentSelectedState());
        this.GetExtendToggle(9)?.SetToggleState(r ? 1 : 0);
        this.SetSelectState(r);
        this.Olt(e);
        this.RLp(r, a);
        this.W2m(e, a);
        this.LLp(a, t.IsMaxLevel)
    }
    WUC(t, e)
    {

        this.GetItem(10)?.SetUIActive(e)
    }
    LLp(t, e)
    {

        this.GetItem(12)?.SetUIActive(t && e);
        this.GetItem(13)?.SetUIActive(t && e)
    }
    KUC(t, e)
    {

        e = !e;
        this.GetItem(11)?.SetUIActive(e)
    }
    W2m(t, e)
    {

        ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashConfigByLevel(t) ? (this.WUC(t, e); this.KUC(t, e)) : (this.WUC(0, e); this.KUC(0, e))
    }
    Olt(t)
    {

        var e = this.GetText(3);
        e && e.SetText(t.toString())
    }
    RLp(t, e)
    {

        var i = this.GetText(3);
        i && i.SetChangeColor(!(t || e), i.changeColor)
    }
    OnSelect()
    {

        this.SetSelectState(!0);
        this.Xpt();
        this.GetExtendToggle(9)?.SetToggleState(1);
        this.RLp(!0; this.TLp)
    }
    OnUnSelect()
    {

        this.SetSelectState(!1);
        let t = !0;
        this.GetCurrentSelectedState() && (t = !1);
        this.GetExtendToggle(9)?.SetToggleState(0, !1, t);
        this.RLp(!1; this.TLp)
    }
    SetSelectState(t)
    {}
    OnMoveItem()
    {}
}
class CalabashAttributeData
{

    constructor()
    {

        this.Type = -1;
        this.Name = void 0;
        this.Value = void 0;
        this.IsUp = !1;
        this.IsCost = !1;
        this.CostCount = 0;
        this.CurrentSelect = !1;
        this.CurrentSelectLevel = 0;
        this.ClickCallBack = void 0;
        this.IsToggleRaycast = !1
    }
}
class CalabashAttributeItem extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.gNe = void 0;
        this.$pt = void 0;
        this.Pe = void 0;
        this.Ypt = !1;
        this.kqe = () =>
        {

            this.Pe?.ClickCallBack?.(this.Pe)
        };
        this.sGe = () =>
        {

            return new CalabashAttributeContentItem
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIVerticalLayout], [8, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    OnStart()
    {

        this.GetVerticalLayout(7).RootUIComp.SetUIActive(!1);
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.gNe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(7); this.sGe)
    }
    Jpt(t)
    {

        this.GetItem(3)?.SetUIActive(!1);
        var e = this.GetText(2);
        e?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(e, t.Value.TextKey, ...t.Value.Params);
        this.GetItem(6)?.SetUIActive(!1)
    }
    zpt(t)
    {

        this.GetItem(3)?.SetUIActive(!1);
        var e = this.GetText(2);
        e = (e?.SetUIActive(!0), t.Value && LguiUtil_1.LguiUtil.TrySetLocalTextNew(e, t.Value.TextKey, ...t.Value.Params), new Array);
        let i = new CalabashAttributeContentData;
        i.Type = 0;
        i.StringKey = "UpAbsorptionTarget";
        i.StringValue = new LguiUtil_1.TableTextArgNew("UpAbsorptionTargetName"), e.push(i), (i = new CalabashAttributeContentData).Type = 0;
        i.StringKey = "UpAbsorptionTimeText";
        var t = t.CurrentSelectLevel;
        a = ModelManager_1.ModelManager.CalabashModel?.GetLeftIntensifyCaptureGuarantee() ?? 0;
        t = (ConfigManager_1.ConfigManager.CalabashConfig?.GetCalabashConfigByLevel(t))?.IntensifyCaptureGuarantee ?? 0;
        i.StringValue = new LguiUtil_1.TableTextArgNew("UpAbsorptionTimeDescText", a.toString(), t.toString()), e.push(i);
        this.gNe?.RefreshByData(e)
    }
    Q2m(t)
    {

        this.GetItem(3)?.SetUIActive(!1);
        var e = this.GetText(2);
        e = (e?.SetUIActive(!0), t.Value && LguiUtil_1.LguiUtil.TrySetLocalTextNew(e, t.Value.TextKey, ...t.Value.Params), new Array);
        let i = new CalabashAttributeContentData;
        i.Type = 0;
        i.StringKey = "UpAbsorptionTarget";
        i.StringValue = new LguiUtil_1.TableTextArgNew("UpAbsorptionTargetName_Junior"), e.push(i), (i = new CalabashAttributeContentData).Type = 0;
        i.StringKey = "UpAbsorptionTimeText";
        var t = t.CurrentSelectLevel;
        a = ModelManager_1.ModelManager.CalabashModel?.GetLeftLowCostIntensifyCaptureGuarantee() ?? 0;
        t = (ConfigManager_1.ConfigManager.CalabashConfig?.GetCalabashConfigByLevel(t))?.LowCostIntensifyCaptureGuarantee ?? 0;
        i.StringValue = new LguiUtil_1.TableTextArgNew("UpAbsorptionTimeDescText", a.toString(), t.toString()), e.push(i);
        this.gNe?.RefreshByData(e)
    }
    Zpt(t)
    {

        this.GetItem(3)?.SetUIActive(!0);
        this.GetText(4)?.SetText(t.CostCount.toString());
        this.GetText(2)?.SetUIActive(!1);
        this.GetItem(6)?.SetUIActive(!1)
    }
    evt(t)
    {

        this.GetItem(3)?.SetUIActive(!1);
        var e = this.GetText(2);
        e = (e?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(e, t.Value.TextKey, ...t.Value.Params), t.CurrentSelectLevel);
        t = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashConfigByLevel(e)?.QualityDropWeight;
        this.GetItem(6)?.SetUIActive(!0);
        const a = new Array;
        t?.forEach((t, e) =>
        {

            var i;
            0 < t && ((i = new CalabashAttributeContentData).Type = 2; i.Key = e; i.Value = t, a.push(i))
        });
        this.gNe?.RefreshByData(a)
    }
    tvt()
    {

        this.Pe?.CurrentSelect ? this.GetExtendToggle(0)?.SetToggleState(1) : this.GetExtendToggle(0)?.SetToggleState(0)
    }
    Refresh(t, e, i)
    {

        switch (this.Pe = t, LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), t.Name); this.GetItem(5)?.SetUIActive(3 === t.Type && t.IsUp); this.tvt(); this.K2m(t.IsToggleRaycast), t.Type)
        {

            case 0:
                this.Jpt(t);
                break;
            case 1:
                this.zpt(t);
                break;
            case 2:
                this.Q2m(t);
                break;
            case 4:
                this.Zpt(t);
                break;
            case 3:
                this.evt(t)
        }
        this.Ypt !== t.CurrentSelect && (this.Ypt = t.CurrentSelect; this.ivt(this.Ypt))
    }
    K2m(t)
    {

        this.GetExtendToggle(0)?.RootUIComp.SetRaycastTarget(t)
    }
    ivt(t)
    {

        this.$pt?.PlaySequencePurely(t ? "Show" : "Hide")
    }
}
class CalabashAttributeContentData
{

    constructor()
    {

        this.Type = -1;
        this.Key = 0;
        this.Value = 0;
        this.StringKey = void 0;
        this.StringValue = void 0
    }
}
class CalabashAttributeContentItem extends GridProxyAbstract_1.GridProxyAbstract
    {

        OnRegisterComponent()
        {

            this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText]]
        }
        Refresh(t, e, i)
        {

            var a;
            0 === t.Type ? (LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(0), t.StringKey), t.StringValue && LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), t.StringValue.TextKey, ...t.StringValue.Params)) : 2 === t.Type && (a = t.Key; t = t.Value; a = ConfigManager_1.ConfigManager.ItemConfig.GetQualityConfig(a), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(0), a?.Name); this.GetText(0)?.SetColor(UE.Color.FromHex(a.DropColor)); this.GetText(1)?.SetText(StringUtils_1.StringUtils.Format("{

                        0
                    } % ",t.toString()));
                    this.GetText(1)?.SetColor(UE.Color.FromHex(a.DropColor)))
            }
        }
        exports.CalabashAttributeContentItem = CalabashAttributeContentItem;
        class CalabashLevelUpTabView extends UiTabViewBase_1.UiTabViewBase
        {

            constructor()
            {

                super(...arguments);
                this.ovt = void 0;
                this.rvt = void 0;
                this.nvt = void 0;
                this.svt = [];
                this.X2m = [];
                this.H3e = void 0;
                this.xsm = 0;
                this.avt = [];
                this.hvt = void 0;
                this.lvt = 0;
                this._vt = -1;
                this.Hra = !0;
                this.dpt = () =>
                {

                    var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(160);
                    ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
                };
                this.uvt = (t, e, i) =>
                {

                    var a = new CalabashGrid;
                    return a.CreateThenShowByActor(t);
                    a.ButtonFunction = this.cvt;
                    a.CheckToggleCanClick = this.RHl;
                    a.ItemCurve = this.hvt, a
                };
                this.RHl = () => !this.ovt.MovingState();
                this.rOe = () => new CalabashLevelUpRewardItemGrid_1.CalabashLevelUpRewardItemGrid;
                this.mvt = () => new CalabashAttributeItem;
                this.g6e = () =>
                {

                    var t = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
                    t = Array.from(
                    {

                        length: t + 1
                    }, (t, e) => e).filter(t => 2 === ModelManager_1.ModelManager.CalabashModel.GetReceiveRewardStateByLevel(t));
                    CalabashController_1.CalabashController.RequestMultiCalabashLevelReward(t)
                };
                this.dvt = e =>
                {

                    if ("CommonRewardView" === e)
                    {

                        e = CommonParamById_1.configCommonParamById.GetIntConfig("StrengthItemId");
                        if (0 !== this.xsm)
                        {

                            e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(e);
                            if (e && e.Parameters)
                            {

                                let t = 0;
                                for (var [, i] of e.Parameters)
                                {

                                    t = i;
                                    break
                                }
                                if (0 !== t)
                                {

                                    var a;
                                    e = PropRewardConfById_1.configPropRewardConfById.GetConfig(t);
                                    if (e)
                                    {

                                        let t = 0;
                                        for (const r of e.Props)
                                            if (r.Id === RoleDefine_1.STRENGTH_MAX_ID)
                                            {

                                                t = r.Value * this.xsm;
                                                break
                                            } 0 !== t && (e = FormationAttributeController_1.FormationAttributeController.GetBaseMax(1); a = {

                                            Name: (a = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexInfo(RoleDefine_1.STRENGTH_MAX_ID)).Name,
                                            IconPath: a.Icon,
                                            ShowArrow: !0,
                                            PreText: Math.floor((e - t) / 100).toString(),
                                            CurText: Math.floor(e / 100).toString()
                                        }; e = {

                                            Title: "PrefabTextItem_HuluStaminaUp_Text",
                                            StrengthUpgradeData:
                                            {

                                                AttributeId: 1,
                                                SingleStrengthValue: CommonParamById_1.configCommonParamById.GetIntConfig("SingleStrengthValue"),
                                                MaxSingleStrengthItemCount: CommonParamById_1.configCommonParamById.GetIntConfig("MaxSingleStrengthItemCount"),
                                                MaxStrength: e
                                            },
                                            AttributeInfo: [a]
                                        }, RoleLevelUpSuccessController_1.RoleLevelUpSuccessController.OpenSuccessAttributeView(e); this.Bsm())
                                    }
                                }
                            }
                        }
                    }
                };
                this.cvt = t =>
                {

                    this.lvt = t;
                    this.ovt.GetCurrentSelectIndex() !== t && this.ovt.AttachToIndex(t);
                    this.Cvt()
                };
                this.gvt = t =>
                {

                    this._vt = t.Type === this._vt ? -1 : t.Type;
                    this.fvt()
                };
                this.pvt = () =>
                {

                    this.vvt();
                    this.Mvt();
                    this.Evt()
                }
            }
            OnRegisterComponent()
            {

                this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIText], [4, UE.UIVerticalLayout], [5, UE.UIHorizontalLayout], [6, UE.UIButtonComponent], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIText], [10, UE.UIText], [11, UE.UIText], [12, UE.UIItem]];
                this.BtnBindInfo = [[6;
this.g6e], [2;
this.dpt]]
            }
            AddEventListener()
            {

                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GetCalabashReward; this.pvt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.dvt)
            }
            RemoveEventListener()
            {

                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GetCalabashReward; this.pvt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.dvt)
            }
            async OnCreateAsync()
            {

                var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CalabashCurve");
                t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat);
                this.hvt = await t.Promise
            }
            OnStart()
            {

                this._vt = -1;
                this.ovt = new NoCircleAttachView_1.NoCircleAttachView(this.GetItem(0).GetOwner());
                var t = this.GetItem(1);
                t.SetUIActive(!1);
                this.ovt.CreateItems(t.GetOwner(), 0; this.uvt);
                this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5); this.rOe);
                this.nvt = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4); this.mvt)
            }
            OnBeforeShow()
            {

                this.vvt(this.Hra);
                this.Hra = !1;
                this.Evt()
            }
            Cvt()
            {

                this.Mvt();
                this.Bsm()
            }
            Mvt()
            {

                this.jqe();
                this.Svt();
                this.fvt()
            }
            Evt()
            {

                var t = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
                e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "PrefabTextItem_HuluCurrentLv_Text", t), ModelManager_1.ModelManager.CalabashModel.GetCalabashAllSchedule());
                i = ModelManager_1.ModelManager.CalabashModel.GetCalabashOwnSchedule();
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), "Phanton_CollectNum", i, e);
                this.$hf(t)
            }
            jqe()
            {

                var t = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashConfigByLevel(this.lvt).RewardId;
                if (t <= 0) this.H3e?.SetActive(!1);
                this.GetItem(12).SetUIActive(!0);
                else
                {

                    var t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(t);
                    i = (this.H3e?.SetActive(!0); this.GetItem(12).SetUIActive(!1), ModelManager_1.ModelManager.CalabashModel.GetReceiveRewardStateByLevel(this.lvt));
                    let e = 0;
                    for (const a of t)
                    {

                        let t = void 0;
                        e < this.avt.length ? t = this.avt[e] : (t = new CalabashLevelUpRewardItemGrid_1.CalabashRewardItemData; this.avt.push(t));
                        t.ReceiveState = i;
                        t.ItemData = [
                        {

                            ItemId: a[0],
                            IncId: 0
}, a[1]], e++
                    }
                    this.H3e?.RefreshByData(this.avt)
                }
            }
            Bsm()
            {

                this.xsm = 0;
                var e = CommonParamById_1.configCommonParamById.GetIntConfig("StrengthItemId");
                i = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
                for (let t = 0; t <= i; t++)
                    if (2 === ModelManager_1.ModelManager.CalabashModel.GetReceiveRewardStateByLevel(t))
                    {

                        var a = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashConfigByLevel(t).RewardId;
                        if (!(a <= 0))
                            for (const r of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(a))
                                if (e === r[0])
                                {

                                    this.xsm += r[1];
                                    break
                                }
                    }
            }
            Svt()
            {

                var t;
                e = ModelManager_1.ModelManager.CalabashModel.GetReceiveRewardStateByLevel(this.lvt);
                this.GetButton(6).RootUIComp.SetUIActive(2 === e);
                this.GetItem(8).SetUIActive(1 === e);
                this.GetItem(7).SetUIActive(3 === e);
                1 === e && (e = this.GetText(9); this.rvt[this.lvt].HasOverFlowExpReach ? (t = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashConfigByLevel(this.lvt); t = ConditionGroupById_1.configConditionGroupById.GetConfig(t.LevelUpCondition), LguiUtil_1.LguiUtil.SetLocalTextNew(e, t.HintText)) : LguiUtil_1.LguiUtil.SetLocalTextNew(e, "PrefabTextItem_HuluLvNotEnough_Text"))
            }
            fvt()
            {

                this.Y2m();
                this.z2m();
                this.J2m();
                this.Z2m();
                this.ekm();
                this.tkm();
                this.svt.forEach(t =>
                {

                    t.ClickCallBack = this.gvt;
                    t.CurrentSelect = this._vt === t.Type;
                    t.CurrentSelectLevel = this.lvt
                });
                this.nvt?.RefreshByData(this.svt)
            }
            z2m()
            {

                var t = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
                e = t >= this.lvt;
                i = this.ikm();
                a = (i.Type = 0; i.Name = "PrefabTextItem_1948060625_Text"; i.IsCost = !1; i.IsUp = !1, ModelManager_1.ModelManager.CalabashModel.GetCatchGainByLevel(this.lvt));
                i.Value = new LguiUtil_1.TableTextArgNew("Text_ExplorationDegree_Text", Math.ceil(a / 10));
                i.IsToggleRaycast = !1, e || (e = ModelManager_1.ModelManager.CalabashModel.GetCatchGainByLevel(t); i.IsUp = e < a)
            }
            J2m()
            {

                var t, e, i, a;
                r = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
                s = ConfigManager_1.ConfigManager.CalabashConfig?.GetCalabashConfigByLevel(r);
                s ? (i = ConfigManager_1.ConfigManager.CalabashConfig?.GetCalabashConfigByLevel(this.lvt); t = r >= this.lvt, i ? ((e = this.ikm()).Type = 1; e.Name = "UpAbsorptionTarget_Advanced"; e.IsCost = !1; e.IsUp = !1; e.IsToggleRaycast = !0; a = ModelManager_1.ModelManager.CalabashModel.GetCatchGainByLevel(this.lvt), (i = i.TempCatchGain) <= a ? e.Value = new LguiUtil_1.TableTextArgNew("PrefabTextItem_HuluTempCatchGainDisable_Text") : (e.Value = new LguiUtil_1.TableTextArgNew("Text_ExplorationDegree_Text", Math.ceil(i / 10)), t || (a = s.TempCatchGain; e.IsUp = a < i))) : Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 87, "找不到对应等级的配置信息", ["CurrentSelectedLevel";
this.lvt])) : Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 87, "找不到对应等级的配置信息", ["curLevel", r])
            }
            Z2m()
            {

                var t;
                e = ConfigManager_1.ConfigManager.CalabashConfig?.GetCalabashConfigByLevel(this.lvt);
                e ? 0 < (e = e.LowCostTempCatchGain) && ((t = this.ikm()).Type = 2; t.Name = "UpAbsorptionTarget_Junior"; t.IsCost = !1; t.IsUp = !1; t.IsToggleRaycast = !0; t.Value = new LguiUtil_1.TableTextArgNew("Text_ExplorationDegree_Text", Math.ceil(e / 10))) : Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 87, "找不到对应等级的配置信息", ["CurrentSelectedLevel";
this.lvt])
            }
            ekm()
            {

                var t, e, i;
                a = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
                r = ConfigManager_1.ConfigManager.CalabashConfig?.GetCalabashConfigByLevel(a);
                r ? (e = ConfigManager_1.ConfigManager.CalabashConfig?.GetCalabashConfigByLevel(this.lvt); i = a >= this.lvt, e ? ((t = this.ikm()).Type = 3; t.Name = "PrefabTextItem_3681645418_Text"; t.IsCost = !1; t.IsUp = !1; e = e.QualityDescription; t.Value = new LguiUtil_1.TableTextArgNew(e), i || (i = r.QualityDescription; t.IsUp = e !== i); t.IsToggleRaycast = !0) : Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 87, "找不到对应等级的配置信息", ["CurrentSelectedLevel";
this.lvt])) : Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 87, "找不到对应等级的配置信息", ["curLevel", a])
            }
            tkm()
            {

                var t, e, i;
                a = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
                r = ConfigManager_1.ConfigManager.CalabashConfig?.GetCalabashConfigByLevel(a);
                r ? (e = ConfigManager_1.ConfigManager.CalabashConfig?.GetCalabashConfigByLevel(this.lvt); i = a >= this.lvt, e ? ((t = this.ikm()).Type = 4; t.Name = "PrefabTextItem_HuluCostLimit_Text"; t.IsCost = !0; t.IsUp = !1; e = e.Cost; t.CostCount = e, i || (i = r.Cost; t.IsUp = i < e); t.IsToggleRaycast = !1) : Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 87, "找不到对应等级的配置信息", ["CurrentSelectedLevel";
this.lvt])) : Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 87, "找不到对应等级的配置信息", ["curLevel", a])
            }
            Y2m()
            {

                for (const t of this.svt) this.X2m.push(t);
                this.svt.length = 0
            }
            ikm()
            {

                let t = this.X2m.shift();
                return t = t || new CalabashAttributeData;
                this.svt.push(t), t
            }
            GetGuideUiItemAndUiItemForShowEx(t)
            {

                var e;
                if (1 === t.length || isNaN(Number(t[0]))) return (e = this.nvt?.GetItemByIndex(Number(t[0]))) ? [e, e] : void 0;
                Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 53, "聚焦引导extraParam项配置有误", ["configParams", t])
            }
            vvt(t = !1)
            {

                var r = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
                s = ModelManager_1.ModelManager.CalabashModel.GetCurrentExp();
                h = ModelManager_1.ModelManager.CalabashModel.GetCalabashMaxLevel();
                this.rvt || (this.rvt = new Array(h));
                let o = 0;
                for (let a = 0; a <= h; a++)
                {

                    var n = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashConfigByLevel(a).LevelUpExp;
                    let t = 0;
                    e = 0;
                    i = (a < r ? (t = n; e = n) : (t = Math.min(n, s - o); e = 0, o += n); this.rvt[a]);
                    i || (i = new CalabashGridData; this.rvt[a] = i);
                    i.Level = a;
                    i.OverFlowExp = t;
                    i.LimitExp = e;
                    i.MaxExp = n;
                    i.IsMaxLevel = a === h;
                    0 === a ? i.HasOverFlowExpReach = !0 : (n = this.rvt[a - 1]; i.HasOverFlowExpReach = n.OverFlowExp === n.MaxExp)
                }
                if (t) this.ovt.ReloadView(this.rvt.length; this.rvt);
                this.ovt.AttachToIndex(r, !0);
                else
                    for (const e of this.ovt.GetItems()) e.SetData(this.rvt), e.RefreshItem()
            }
            $hf(t)
            {

                var e;
                ModelManager_1.ModelManager.CalabashModel.GetCalabashMaxLevel() <= t ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(3), "DataBankLevelTips_Max") : (e = ModelManager_1.ModelManager.CalabashModel.GetCurrentExp(); t = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashConfigByLevel(t)?.LevelUpExp ?? 0, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "CalabashLevelUpTabView_ExpText", e.toString(), t.toString()))
            }
        }
        exports.CalabashLevelUpTabView = CalabashLevelUpTabView;
        //# sourceMappingURL=CalabashLevelUpTabView.js.map
