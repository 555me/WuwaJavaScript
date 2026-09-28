"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InventoryView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
StringBuilder_1 = require("../../../../Core/Utils/StringBuilder");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LevelGeneralCommons_1 = require("../../../LevelGamePlay/LevelGeneralCommons");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
CommonCurrencyItem_1 = require("../../Common/CommonCurrencyItem");
FilterSortEntrance_1 = require("../../Common/FilterSort/FilterSortEntrance");
ItemTipsDefine_1 = require("../../Common/ItemTips/ItemTipsDefine");
ItemTipsUtilTool_1 = require("../../Common/ItemTips/ItemTipsUtilTool");
ItemTipsWithButton_1 = require("../../Common/ItemTips/ItemTipsWithButton");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
NumberSelectComponent_1 = require("../../Common/NumberSelect/NumberSelectComponent");
CommonTabComponentData_1 = require("../../Common/TabComponent/CommonTabComponentData");
CommonTabData_1 = require("../../Common/TabComponent/CommonTabData");
CommonTabTitleData_1 = require("../../Common/TabComponent/CommonTabTitleData");
TabComponentWithCaptionItem_1 = require("../../Common/TabComponent/TabComponentWithCaptionItem");
CommonTabItem_1 = require("../../Common/TabComponent/TabItem/CommonTabItem");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
MusicalInstrumentDefine_1 = require("../../MusicalInstrument/MusicalInstrumentDefine");
SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager");
LguiUtil_1 = require("../../Util/LguiUtil");
LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView");
InventoryDefine_1 = require("../InventoryDefine");
CommonItemData_1 = require("../ItemData/CommonItemData");
ItemViewData_1 = require("../ItemViewData");
PhantomStackUtil_1 = require("../PhantomStackUtil");
InventoryMediumItemGrid_1 = require("./InventoryMediumItemGrid");
ItemExpiredAutoConvertTipsViewDefine_1 = require("./ItemExpiredAutoConvertTipsViewDefine");
ItemViewDefine_1 = require("./ItemViewDefine");
PhantomStackCountPopupView_1 = require("./PhantomStackCountPopupView");
class InventoryView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Kci = void 0;
        this.sdi = 0;
        this.xmi = [];
        this.JPt = void 0;
        this.adi = void 0;
        this.hdi = void 0;
        this.ldi = new Map;
        this._di = void 0;
        this.udi = void 0;
        this.cdi = [];
        this.mdi = new Map;
        this.Ivt = void 0;
        this.ddi = void 0;
        this.SPe = void 0;
        this.vxt = void 0;
        this.TipsButtonRelationMap = void 0;
        this.TipsButtonIndexMap = void 0;
        this.Cdi = void 0;
        this.ccM = void 0;
        this.gdi = 0;
        this.WGe = void 0;
        this.fdi = !1;
        this.pdi = !1;
        this.vdi = !1;
        this.Mdi = !1;
        this.InvalidItemTempList = [];
        this.IsInvalidItemViewShow = !1;
        this.Qqp = [];
        this.IsExpireConvertItemViewShow = !1;
        this.Edi = () =>
        {
            this.Sdi()
        };
        this.ydi = t =>
        {
            this.bRy() && (this.IsInvalidItemViewShow ? this.InvalidItemTempList.push(t) : this.Idi(t))
        };
        this.Xqp = (t, e) =>
        {
            var i;
            this.bRy() && ((i = new ItemExpiredAutoConvertTipsViewDefine_1.ItemExpiredAutoConvertTipsViewDefine).BeforeItemList = t; i.AfterItemList = e; i.TitleText = "AutoConvertText_1"; i.BeforeTitleText = "AutoConvertText_2"; i.AfterTitleText = "AutoConvertText_3"; i.OnConfirmCallBack = () =>
            {
                this.Yqp()
            }; this.Qqp.push(i); this.Yqp())
        };
        this.Tdi = () =>
        {
            1 === this.gdi && this.SetViewMode(0)
        };
        this.Ldi = () =>
        {
            0 === this.gdi && this.SetViewMode(1)
        };
        this.OnClickedUseItemButton = () =>
        {
            var t;
            e = ModelManager_1.ModelManager.InventoryModel;
            i = e.GetSelectedItemData();
            i && (this.Ddi(i); 2 === i.GetRedDotDisableRule() && this.Rdi(i); 0 === (t = i.GetItemDataType()) ? (e.SaveNewCommonItemConfigIdList(), e.SaveRedDotCommonItemConfigIdList()) : (e.SaveNewAttributeItemUniqueIdList(), e.SaveRedDotAttributeItemUniqueIdList()), 0 <= (e = this.cdi.indexOf(i)) && this.JPt.RefreshGridProxy(e); this.Udi(0, !1); this.Adi(i); 18 === t ? ControllerHolder_1.ControllerHolder.SkinController.SkipToCalabashSkinView(i.GetConfigId()) : ControllerHolder_1.ControllerHolder.InventoryController.TryUseItem(i.GetConfigId(), 1))
        };
        this.OnClickedSpecialItemFuncUseButton = () =>
        {
            var t = ModelManager_1.ModelManager.InventoryModel;
            e = t.GetSelectedItemData();
            e && (this.Ddi(e); 2 === e.GetRedDotDisableRule() && this.Rdi(e); 0 === e.GetItemDataType() ? (t.SaveNewCommonItemConfigIdList(), t.SaveRedDotCommonItemConfigIdList()) : (t.SaveNewAttributeItemUniqueIdList(), t.SaveRedDotAttributeItemUniqueIdList()); this.Adi(e), ControllerHolder_1.ControllerHolder.SpecialItemController.AutoEquipOrUnEquipSpecialItem(e.GetConfigId())) && UiManager_1.UiManager.ResetToBattleView()
        };
        this.OnClickedWeaponCultivateButton = () =>
        {
            var t = ModelManager_1.ModelManager.InventoryModel.GetSelectedItemData();
            t && SkipTaskManager_1.SkipTaskManager.Run(4; t.GetUniqueId())
        };
        this.OnClickedVisionCultivateButton = () =>
        {
            var t = ModelManager_1.ModelManager.InventoryModel.GetSelectedItemData();
            t && SkipTaskManager_1.SkipTaskManager.Run(5; t.GetUniqueId())
        };
        this.O6a = () =>
        {
            ControllerHolder_1.ControllerHolder.FragmentMemoryController.OpenFragmentMemoryView()
        };
        this.Vgt = () =>
        {
            UiManager_1.UiManager.CloseView("InventoryView"), UiManager_1.UiManager.IsViewShow("PowerView") && UiManager_1.UiManager.CloseView("PowerView")
        };
        this.Esu = () =>
        {
            var t = ConfigManager_1.ConfigManager.SpecialItemConfig.GetConfig(this.Kci?.GetConfigId() ?? 0);
            t = 0 < (t?.Parameters?.length ?? 0) ? parseInt(t?.Parameters[0] ?? "0") : 0;
            ControllerHolder_1.ControllerHolder.QuestReviewController.OpenQuestReview(t)
        };
        this.SWy = () =>
        {
            var t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(MusicalInstrumentDefine_1.GUQIN_ITEM_ID).RestrictConditionGroupId;
            if (void 0 !== t && 0 < t && ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(t.toString(), void 0, !1)) return void((t = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(t)) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(t));
            ControllerHolder_1.ControllerHolder.MusicalInstrumentController.Enter(
            {
                Type: 0
            })
        };
        this.wdi = () =>
        {
            this.Bdi()
        };
        this.bdi = () =>
        {
            this.Bdi()
        };
        this.qdi = () =>
        {
            this.Bdi()
        };
        this.IQp = () =>
        {
            this.Bdi()
        };
        this.Gdi = t =>
        {
            this.Bdi()
        };
        this.Ndi = t =>
        {
            this.Bdi()
        };
        this.$Vi = () =>
        {
            this.Bdi()
        };
        this.Uft = (t, e, i) =>
        {
            this.Odi(), ConfigManager_1.ConfigManager.BuffItemConfig.IsBuffItem(t) && (t = ModelManager_1.ModelManager.BuffItemModel.GetBuffItemRemainCdTime(t); this.kdi(0, t <= 0))
        };
        this.X4l = (t, e) =>
        {
            var i;
            this.Kci && (i = this.Kci.GetItemDataBase()).IsBuffEquipItem() && this.Y4l(i)
        };
        this.e9e = (t, e) =>
        {};
        this.$Ge = t =>
        {
            "UseBuffItemView" === t && (this.SPe.StopSequenceByKey("Tc"); this.SPe.PlaySequencePurely("Tc", !1, !0); t = this.cdi[this.sdi]) && this.Xpt(t)
        };
        this.zze = () =>
        {
            this.Fdi()
        };
        this.I3a = e =>
        {
            var i = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(e);
            if (i)
                for (let t = 0; t < this.cdi.length; t++)
                {
                    var s = this.cdi[t];
                    if (s.GetUniqueId() === e)
                    {
                        s.SetIsLock(i.GetIsLock());
                        s.SetIsDeprecate(i.GetIsDeprecated()), s.RemoveNewItem();
                        this.JPt.RefreshGridProxy(t);
                        break
                    }
                }
        };
        this.GGu = t =>
        {
            var e = ModelManager_1.ModelManager.InventoryModel;
            i = new Set(t);
            for (let t = 0; t < this.cdi.length; t++)
            {
                var s;
                r = this.cdi[t];
                i.has(r.GetUniqueId()) && (s = e.GetAttributeItemData(r.GetUniqueId())) && (r.SetIsLock(s.GetIsLock()); r.SetIsDeprecate(s.GetIsDeprecated()), r.RemoveNewItem(); this.JPt.RefreshGridProxy(t))
            }
        };
        this.FNt = (t, e, i) =>
        {
            this.fdi = !0;
            let s = t;
            if (0 === this.gdi && (s = this.TQp(s)); 1 === this.gdi && (s.sort(this.SortViewDataSelectOn); this.SetDestroyAllSelectedState(void 0, !1)); this.cdi = s; this.jNt(s); this.pdi) this.Eud(s);
            this.Xpt(this.Hdi());
            else if (1 === i) this.Xpt(s[0]);
            else
            {
                let t = void 0;
                this.Kci && this.cdi.includes(this.Kci) && (t = this.Kci);
                this.Xpt(t ?? s[0])
            }
            this.fdi = !1;
            this.pdi = !1
        };
        this.cHe = () =>
        {
            var t = new InventoryMediumItemGrid_1.InventoryMediumItemGrid;
            return t.BindOnItemButtonClickedCallback(this.BTt), t
        };
        this.jdi = (t, e) =>
        {
            return new CommonTabItem_1.CommonTabItem
        };
        this.Wdi = t =>
        {
            var e = ModelManager_1.ModelManager.InventoryModel;
            e.GetSelectedTypeIndex() !== t && (this.Kdi(); e.SetSelectedTypeIndex(t); this.Qdi(t); 1 === t) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "InventoryPhantomTab")
        };
        this.yqe = t =>
        {
            t = this.ddi[t];
            return new CommonTabData_1.CommonTabData(t.Icon, new CommonTabTitleData_1.CommonTabTitleData(t.Name))
        };
        this.BTt = t =>
        {
            var e;
            this.Kci === t ? (e = this.cdi.indexOf(t); this.JPt.DeselectCurrentGridProxy(!1); this.JPt.SelectGridProxy(e), 1 !== this.gdi || this.VXS(t) || this.Xdi(!t.GetSelectOn(), t)) : this.Xpt(t)
        };
        this.$di = () =>
        {
            this.Ydi()
        };
        this.Jdi = () =>
        {
            ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("ItemDestroyNotJump")
        };
        this.zdi = 0;
        this.Zdi = new Set;
        this.OnClickedDestroyExecuteButton = () =>
        {
            if (1 === this.gdi)
                if (0 === this.Zdi.size) ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("ItemDestroyNotChoose");
                else
                {
                    let i = !1;
                    s = !1;
                    r = !1;
                    n = 0;
                    const _ = [];
                    var t;
                    o = Array.from(this.Zdi.values());
                    h = (o.sort(this.SortViewDataConfigId), o.length);
                    for (let e = 0; e < h; e++)
                    {
                        let t = 0;
                        for (; e + 1 < h && o[e].GetConfigId() === o[e + 1].GetConfigId() && 0 === o[e].GetUniqueId() && 0 === o[e + 1].GetUniqueId();) t += o[e].GetSelectNum(), e++;
                        var a = {
                            L8n: o[e].GetConfigId(),
                            b9n: o[e].GetUniqueId(),
                            m9n: t + o[e].GetSelectNum()
                        };
                        _.push(a), 0 < a.b9n && ModelManager_1.ModelManager.VisionEquipGroupModel.CheckVisionConsumeBreakGroup(a.b9n, a.m9n) && (i = !0), PhantomStackUtil_1.PhantomStackUtil.IsStackedPhantom(a.b9n) && (n += a.m9n), 4 <= o[e].GetQuality() && (r = !0), (i || 0 < n || !s && r) && (s = !0)
                    }
                    const e = () =>
                    {
                        ControllerHolder_1.ControllerHolder.InventoryController.ItemDestructPreviewRequest(_)
                    };
                    if (ModelManager_1.ModelManager.InventoryModel.IsConfirmDestruction || !s) e();
                    else
                    {
                        const v = () =>
                        {
                            var t;
                            0 < n ? (t = r ? 572 : 573, (t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(t)).SetTextArgs(n.toString()); t.HasToggle = !0; t.ToggleText = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_ItemRecycleConfirmToggle_text"); t.SetToggleFunction(this.RMt), t.FunctionMap.set(2, e), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : r ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(167)).HasToggle = !0; t.ToggleText = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_ItemRecycleConfirmToggle_text"); t.SetToggleFunction(this.RMt), t.FunctionMap.set(2, e), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : e()
                        };
                        i ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(247)).FunctionMap.set(2, () =>
                        {
                            v()
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : v()
                    }
                }
        };
        this.RMt = t =>
        {
            ModelManager_1.ModelManager.InventoryModel.IsConfirmDestruction = t
        };
        this.eCi = t =>
        {
            if (1 === this.gdi)
                if (t)
                {
                    for (const i of Array.from(this.Zdi.values()))
                    {
                        var e = this.HXS(i);
                        i.GetSelectNum() >= e || this.$XS(i, e)
                    }
                    for (const s of this.cdi)
                    {
                        if (this.tCi()) break;
                        s.GetSelectOn() || s.IsItemCanDestroy() && 0 !== s.GetUniqueId() && this.Xdi(!0, s)
                    }
                }
            else
                for (const r of this.cdi) r.IsItemCanDestroy() && 0 !== r.GetUniqueId() && this.Xdi(!1, r)
        };
        this.Kqu = () =>
        {
            let t = this.Kci?.GetUniqueId() ?? 0;
            3 !== this.Kci?.GetItemDataType() && (t = 0), UiManager_1.UiManager.OpenView("PhantomManageView", t)
        };
        this.g_C = () =>
        {
            ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashRootView("VisionRecoveryTabView")
        };
        this.omC = () =>
        {
            ControllerHolder_1.ControllerHolder.InventoryController.OpenManageConfigNewView()
        };
        this.SortViewDataSelectOn = (t, e) =>
        {
            t = t.GetSelectOn() ? 1 : 0;
            return (e.GetSelectOn() ? 1 : 0) - t
        };
        this.SortViewDataConfigId = (t, e) => t.GetConfigId() - e.GetConfigId();
        this.KGe = t =>
        {
            var e = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById("ItemRecycleCount");
            return new LguiUtil_1.TableTextArgNew(e, t)
        };
        this.QGe = t =>
        {
            var e;
            !this.Kci || (e = this.cdi.indexOf(this.Kci)) < 0 || (this.Kci.SetSelectNum(t); this.JPt.RefreshGridProxy(e))
        }
    }
    PRy()
    {
        return !ModelManager_1.ModelManager.RecallQuestModel.IsInRecallInstance()
    }
    bRy()
    {
        return this.PRy()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText], [6, UE.UILoopScrollViewComponent], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIButtonComponent], [14, UE.UIButtonComponent], [15, UE.UIItem], [16, UE.UIText], [17, UE.UIText], [18, UE.UIExtendToggle], [19, UE.UIItem], [20, UE.UIButtonComponent], [21, UE.UIButtonComponent], [22, UE.UIButtonComponent], [23, UE.UIButtonComponent]];
        this.BtnBindInfo = [[13;
this.Ldi], [14;
this.Tdi], [20;
this.OnClickedDestroyExecuteButton], [18;
this.eCi], [21;
this.Kqu], [22;
this.g_C], [23;
this.omC]]
    }
    iCi()
    {
        this.TipsButtonIndexMap = new Map;
        this.TipsButtonRelationMap = new Map;
        this.TipsButtonRelationMap.set(0,
        {
            Function: this.OnClickedUseItemButton,
            Text: "HotKeyText_UseItemTips_Name",
            Index: 0
        });
        this.TipsButtonRelationMap.set(1,
        {
            Function: this.OnClickedSpecialItemFuncUseButton,
            Text: "Text_ButtonTextConfirm_Text",
            Index: 0
        });
        this.TipsButtonRelationMap.set(2,
        {
            Function: this.OnClickedWeaponCultivateButton,
            Text: "Text_BagFosterButton_Text",
            Index: 0
        });
        this.TipsButtonRelationMap.set(3,
        {
            Function: this.OnClickedVisionCultivateButton,
            Text: "Text_BagFosterButton_Text",
            Index: 0
        });
        this.TipsButtonRelationMap.set(4,
        {
            Function: this.O6a,
            Text: "Text_FragmentMemoryButton_Text",
            Index: 0
        });
        this.TipsButtonRelationMap.set(5,
        {
            Function: this.OnClickedUseItemButton,
            Text: "Mask_Wear_01",
            Index: 0
        });
        this.TipsButtonRelationMap.set(6,
        {
            Function: this.Esu,
            Text: "Item_70140005_UseTip",
            Index: 0
        });
        this.TipsButtonRelationMap.set(7,
        {
            Function: this.SWy,
            Text: "HotKeyText_UseItemTips_Name",
            Index: 0
        })
    }
    async OnBeforeStartAsync()
    {
        var t = this.GetItem(9);
        e = this.GetItem(10);
        i = (this._di = new CommonCurrencyItem_1.CommonCurrencyItem; this.udi = new CommonCurrencyItem_1.CommonCurrencyItem; this.GetItem(11));
        t = (this.vxt = new ItemTipsWithButton_1.ItemTipsWithButtonComponent, await this._di.CreateByActorAsync(t.GetOwner()), await this.udi.CreateByActorAsync(e.GetOwner()), await this.vxt.CreateByActorAsync(i.GetOwner()); this.Iud(); this.Tud(), ModelManager_1.ModelManager.InventoryModel);
        e = t.GetSelectedTypeIndex();
        i = (this.Kci = t.GetSelectedItemData(); this.sdi = 0; this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem); this.GetItem(19));
        t = (this.WGe = new NumberSelectComponent_1.NumberSelectComponent(i); this.WGe.SetMinValue(1); this.WGe.SetUiActive(!1); this.GetExtendToggle(18)?.RootUIComp.SetUIActive(!1); this.iCi(), await this.oCi(e); this.rCi(); this.nCi(); this.sCi(); this.Fdi(); this.Cdi = new Array(this.ddi.length).fill(0); this.ccM = new Array(this.ddi.length).fill(0); this.GetItem(8));
        i = t.GetWidth();
        e = t.GetHeight();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Inventory", 38, "背包物品滚动框ViewPort尺寸：", ["宽度", i], ["高度", e]);
        this.aPv()
    }
    aPv()
    {
        this._di && this.udi && ModelManager_1.ModelManager.InventoryModel.SupportInventoryViewShowCurrency() && (this._di.ShowAsync(); this.udi.ShowAsync())
    }
    OnStart()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionRefineSubNeedAck)
    }
    OnAfterPlayStartSequence()
    {
        var t = this.Ivt.GetSelectedIndex();
        this.Ivt.ScrollToToggleByIndex(t)
    }
    OnBeforeShow()
    {
        var t = ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex();
        this.Ivt.SelectToggleByIndex(t, !0);
        this.Qdi(t)
    }
    OnAfterShow()
    {
        this.aCi();
        this.hCi()
    }
    OnBeforeDestroy()
    {
        for (const e of this.xmi) e.Destroy();
        this.lCi();
        this._Ci();
        this.xmi.length = 0;
        this.sdi = 0;
        this.Kci = void 0;
        this.JPt = void 0;
        this.adi.Destroy();
        this._di.Destroy();
        this._di = void 0;
        this.udi.Destroy();
        this.udi = void 0;
        this.vxt.Destroy();
        this.vxt = void 0;
        this.Cdi = void 0;
        this.ccM = void 0;
        this.Ivt && (this.Ivt.Destroy(); this.Ivt = void 0);
        var t = ModelManager_1.ModelManager.InventoryModel;
        t.SaveNewCommonItemConfigIdList(), t.SaveNewAttributeItemUniqueIdList(), t.SaveRedDotCommonItemConfigIdList(), t.SaveRedDotAttributeItemUniqueIdList()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddWeaponItemList; this.wdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddPhantomItemList; this.bdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRemoveWeaponItem; this.Gdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRemovePhantomItem; this.Ndi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhantomItemUpdate; this.$Vi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueChange; this.I3a), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueBatchChange; this.GGu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUseBuffItem; this.Uft), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEquipBuffItemUpdate; this.X4l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemUse; this.e9e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TriggerUiTimeDilation; this.zze), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSpecialItemUpdate; this.$di), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NotifyInvalidItem; this.ydi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NotifyExpireConvertItem; this.Xqp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleDevTargetRoleIdChange; this.IQp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleDevelopNeedItemsChanged; this.IQp)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddWeaponItemList; this.wdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddPhantomItemList; this.bdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRemoveWeaponItem; this.Gdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRemovePhantomItem; this.Ndi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhantomItemUpdate; this.$Vi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueChange; this.I3a), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueBatchChange; this.GGu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUseBuffItem; this.Uft), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEquipBuffItemUpdate; this.X4l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemUse; this.e9e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TriggerUiTimeDilation; this.zze), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSpecialItemUpdate; this.$di), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NotifyInvalidItem; this.ydi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NotifyExpireConvertItem; this.Xqp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleDevTargetRoleIdChange; this.IQp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleDevelopNeedItemsChanged; this.IQp)
    }
    Odi()
    {
        this.ldi.clear(), ModelManager_1.ModelManager.BuffItemModel.GetInCdBuffItemMap(this.ldi);
        this.ldi.size <= 0 ? this.lCi() : (this.Sdi(), TimerSystem_1.GameplayTimerSystem.Has(this.hdi) || (this.hdi = TimerSystem_1.GameplayTimerSystem.Forever(this.Edi, ItemViewDefine_1.REFRESH_CD_INTERVAL)); this.Fdi())
    }
    lCi()
    {
        TimerSystem_1.GameplayTimerSystem.Has(this.hdi) && TimerSystem_1.GameplayTimerSystem.Remove(this.hdi);
        this.hdi = void 0
    }
    Sdi()
    {
        var t = [];
        for (const s of this.ldi.values())
        {
            var e;
            i = s.ItemConfigId;
            for (let t = 0; t < this.cdi.length; t++) this.cdi[t].GetConfigId() === i && this.JPt.IsGridDisplaying(t) && (e = this.JPt.UnsafeGetGridProxy(t)) && e.RefreshCoolDown();
            s.GetBuffItemRemainCdTime() <= 0 && t.push(i)
        }
        for (const r of t) this.ldi.delete(r);
        r === this.Kci.GetConfigId() && this.kdi(0, !0)
    }
    hCi()
    {
        this.bRy() && ControllerHolder_1.ControllerHolder.InventoryController.InvalidItemCheckRequest()
    }
    uCi()
    {
        var t = this.InvalidItemTempList.pop();
        t && this.Idi(t)
    }
    Idi(t)
    {
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(174);
        e.IsMultipleView = !0;
        e.ItemIdMap = t;
        e.SetCloseFunction(() =>
        {
            this.IsInvalidItemViewShow = !1;
            this.uCi()
        });
        this.IsInvalidItemViewShow = !0, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
    }
    Yqp()
    {
        var t = this.Qqp.pop();
        t && this.zqp(t)
    }
    zqp(t)
    {
        UiManager_1.UiManager.OpenView("ItemExpiredAutoConvertTipsView", t)
    }
    Bdi()
    {
        this.SetViewMode(this.gdi);
        this.aCi()
    }
    Fdi()
    {
        var t;
        !TimerSystem_1.GameplayTimerSystem.Has(this.hdi) || (t = Time_1.Time.TimeDilation) <= 0 || TimerSystem_1.GameplayTimerSystem.ChangeDilation(this.hdi, t)
    }
    cCi(t)
    {
        var e = t.GetConfigId();
        i = t.GetIsShowUseButton();
        s = (i && this.mCi([0]), t.IsBuffItem());
        s && i && (s = ModelManager_1.ModelManager.BuffItemModel.GetBuffItemRemainCdTime(e); this.kdi(0, s <= 0));
        2 === t.GetRedDotDisableRule() ? this.Udi(0, t.HasRedDot()) : this.Udi(0, !1)
    }
    Y4l(t)
    {
        var e = t.IsBuffEquippedItem();
        let i = e ? "Mask_Remove_01" : "Mask_Wear_01";
        e || ModelManager_1.ModelManager.BuffItemModel.IsEquippedBuffCategory(ConfigManager_1.ConfigManager.BuffItemConfig.GetBuffEquipItemCategory(t.GetConfigId())) && (i = "Instead");
        this.fCi(5, i)
    }
    G6a(t)
    {
        var e = new Array;
        if (this.Kci) switch (this.Kci.GetItemType())
        {
            case 13:
                var i = ConfigManager_1.ConfigManager.SpecialItemConfig.GetConfig(t.GetConfigId());
                if (0 < i.UseButtonAdditionParam.length)
                    for (const s of i.UseButtonAdditionParam) 1 === s && !ModelManager_1.ModelManager.RouletteModel.IsExploreRouletteOpen() || e.push(s);
                else ModelManager_1.ModelManager.RouletteModel.IsExploreRouletteOpen() && 0 === i.SpecialItemType && e.push(1);
                break;
            case 2:
                e.push(2);
                break;
            case 9:
                e.push(3);
                break;
            default:
                i = t;
                i.GetConfig().ShowUseButton && (i.IsBuffEquipItem() ? e.push(5) : e.push(0))
        }
        return e
    }
    Ydi()
    {
        if (this.Kci)
        {
            var e = this.Kci.GetConfigId();
            i = ModelManager_1.ModelManager.SpecialItemModel.GetEquipSpecialItemId();
            let t = void 0;
            t = e === i ? "UnEquip" : void 0 !== i ? "Instead" : "Equip";
            this.fCi(1, t)
        }
    }
    sCi()
    {
        this.adi = new FilterSortEntrance_1.FilterSortEntrance(this.GetItem(12); this.FNt)
    }
    pCi(t)
    {
        for (const i of this.ddi)
        {
            var e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(i.Id);
            e = 0 === t ? e.UseWayId : e.DestroyUseWayId;
            this.adi.ClearData(e)
        }
    }
    vCi(t)
    {
        var e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(t);
        i = void 0 !== e && e?.bFilterSortVisible;
        let s = 0;
        var r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(t);
        switch (this.gdi)
        {
            case 0:
                s = r.UseWayId;
                this.adi.SetUiActive(i);
                break;
            case 1:
                s = r.DestroyUseWayId;
                var n = 0 === this.zdi;
                this.adi.SetUiActive(i && n)
        }
        e = this.MCi(t);
        this.ECi(s, e);
        this.SCi(t, e)
    }
    NJu(t)
    {
        this.SetButtonUiActive(21; 3 === t && 0 === this.gdi);
        var e = ModelManager_1.ModelManager.FunctionModel.IsOpen(InventoryDefine_1.MANAGE_CONFIG_FUNCTION_ID);
        this.SetButtonUiActive(22, e && 3 === t && 0 === this.gdi);
        this.SetButtonUiActive(23, e && 3 === t && 0 === this.gdi)
    }
    ECi(t, e)
    {
        var i = 0 === this.gdi ? 1 : 2;
        this.adi.UpdateDataWithConfig(t, i, e)
    }
    RQp()
    {
        var t = ModelManager_1.ModelManager.RoleDevelopModel;
        return !(!t || 0 === t.DevTargetRoleId) && ModelManager_1.ModelManager.InventoryModel.IsResourceOrMaterialTab()
    }
    TQp(t)
    {
        if (!this.RQp()) return t;
        var e = ModelManager_1.ModelManager.RoleDevelopModel;
        i = [];
        s = [];
        for (const r of t)(0 < e.GetDevelopRoleNeedItemDeficitCount(r.GetConfigId()) ? i : s).push(r);
        return i.push(...s), i
    }
    Hdi()
    {
        var t = ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex();
        e = this.ccM[t];
        if (0 < e)
            for (const i of this.cdi)
                if (i.GetUniqueId() === e) return i;
        t = this.Cdi[t];
        return this.cdi.length > t ? this.cdi[t] : 0 < this.cdi.length ? this.cdi[0] : void 0
    }
    jNt(t)
    {
        var e;
        this.JPt && (e = t.length; this.JPt.RefreshByData(t, void 0, () =>
        {
            this.yCi(t.length <= 0)
        }, !0), e <= 0) && ModelManager_1.ModelManager.InventoryModel.SetSelectedItemViewData(void 0)
    }
    nCi()
    {
        var t = this.GetItem(7);
        e = t.GetOwner();
        t.SetUIActive(!0);
        this.JPt = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(6), e; this.cHe);
        t.SetUIActive(!1)
    }
    rCi()
    {
        this._di.RefreshTemp(InventoryDefine_1.COMMON_COIN);
        this._di.SetToPayShopFunction();
        this._di.RefreshAddButtonActive();
        this.udi.RefreshTemp(InventoryDefine_1.ADVANCED_COIN);
        this.udi.SetToPayShopFunction();
        this.udi.RefreshAddButtonActive()
    }
    Iud()
    {
        this.ddi = ModelManager_1.ModelManager.InventoryModel.GetOpenIdMainTypeConfig();
        this.ddi.length <= 0 || this.ddi.sort((t, e) => t.SequenceId - e.SequenceId)
    }
    async oCi(t)
    {
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.jdi; this.Wdi; this.yqe);
        e = (this.Ivt = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(1), e; this.Vgt); this.ICi(this.ddi));
        await this.Ivt.RefreshTabItemAsync(e);
        this.Ivt.SelectToggleByIndex(t, !0);
        this.Ivt.GetTabItemByIndex(1)
    }
    ICi(t)
    {
        var e = t.length;
        i = this.Ivt.CreateTabItemDataByLength(e);
        for (let t = 0; t < e; t++)
        {
            var s = this.ddi[t];
            s && this.PRy() && (i[t].RedDotName = this.TCi(s.Id))
        }
        return i
    }
    TCi(t)
    {
        let e = void 0;
        switch (t)
        {
            case 0:
                e = "InventoryVirtual";
                break;
            case 1:
                e = "InventoryCommon";
                break;
            case 2:
                e = "InventoryWeapon";
                break;
            case 3:
                e = "InventoryPhantom";
                break;
            case 4:
                e = "InventoryCollection";
                break;
            case 5:
                e = "InventoryMaterial";
                break;
            case 6:
                e = "InventoryMission";
                break;
            case 7:
                e = "InventorySpecial";
                break;
            case 8:
                e = "InventoryCard"
        }
        return e
    }
    LCi()
    {
        var t = ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex();
        this.Qdi(t)
    }
    Qdi(t)
    {
        this.pdi = !0;
        t = this.ddi[t].Id;
        this.vCi(t);
        this.NJu(t);
        this.Odi();
        this.JCC()
    }
    MCi(t)
    {
        this._Ci();
        var e, i, s;
        r = ModelManager_1.ModelManager.InventoryModel;
        for (const n of r.GetItemDataBaseByMainType(t)) n.IsShowInInventory() && (n instanceof CommonItemData_1.CommonItemData ? (s = n.GetMaxStackCount()) <= 0 || (e = n.GetConfig()) && (i = n.GetConfigId(); this.DCi(e.Id; n.GetCount(), s, e.QualityId, !1, !1, r.IsNewCommonItem(i), r.IsCommonItemHasRedDot(i), n)) : (s = n.GetItemViewDataInfo(this.gdi)) && this.RCi(s));
        return this.cdi
    }
    _Ci()
    {
        this.cdi.length = 0;
        this.mdi.clear()
    }
    aCi()
    {
        if (this.ddi && this.PRy())
        {
            var t = [];
            for (const o of this.ddi)
            {
                var e = ModelManager_1.ModelManager.InventoryModel.GetInventoryItemGridCountByMainType(o.Id);
                i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(o.Id);
                s = i.PackageId;
                ConfigManager_1.ConfigManager.InventoryConfig.GetPackageConfig(s).Capacity <= e && 3 !== o.Id && (s = i.Name; e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(s) + " ", t.push(e))
            }
            if (this.JCC(), !ControllerHolder_1.ControllerHolder.InventoryController.CheckAndShowPhantomTips())
                if (!this.vdi && 0 < t.length)
                {
                    var r = new StringBuilder_1.StringBuilder;
                    for (const h of t) r.Append(h);
                    var n = new ConfirmBoxDefine_1.ConfirmBoxDataNew(173);
                    n.SetTextArgs(r.ToString());
                    this.vdi = !0, n.FunctionMap.set(1, () =>
                    {
                        this.vdi = !1
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(n)
                }
        }
    }
    JCC()
    {
        var t = ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex();
        t = this.ddi[t];
        e = ModelManager_1.ModelManager.InventoryModel.GetInventoryItemGridCountByMainType(t.Id);
        i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(t.Id).PackageId;
        i = ConfigManager_1.ConfigManager.InventoryConfig.GetPackageConfig(i).Capacity <= e && 3 !== t.Id;
        this.Mdi !== i && (this.UCi(i); this.Mdi = i)
    }
    UCi(t)
    {
        t ? this.UiViewSequence.PlaySequence("Notice") : this.UiViewSequence.StopSequenceByKey("Notice", void 0, !0)
    }
    RCi(t)
    {
        var e = new ItemViewData_1.ItemViewData(t);
        for (const s of Array.from(this.Zdi.values()))
            if (s.IsEqual(e, !0))
            {
                e.SetSelectOn(s.GetSelectOn());
                e.SetSelectNum(s.GetSelectNum());
                break
            } this.cdi.push(e);
        t = t.ConfigId;
        let i = this.mdi.get(t);
        return i || (i = new Set; this.mdi.set(t, i)), i.add(e), e
    }
    ACi(t)
    {
        return this.mdi.get(t)
    }
    DCi(i, s, r, n, o, h, a, _, v)
    {
        if (!(r <= 0))
        {
            let t = s;
            e = 0;
            const m = {
                ConfigId: i,
                Count: r,
                QualityId: n,
                IsLock: o,
                IsDeprecate: h,
                IsNewItem: a,
                ItemDataType: 0,
                ItemDataBase: v,
                HasRedDot: _,
                ItemOperationMode: this.gdi,
                IsSelectOn: !1,
                SelectOnNum: 0,
                StackId: 0
            };
            for (; 0 < t - r;)
            {
                const m = {
                    ConfigId: i,
                    Count: r,
                    QualityId: n,
                    IsLock: o,
                    IsDeprecate: h,
                    IsNewItem: a,
                    ItemDataType: 0,
                    ItemDataBase: v,
                    HasRedDot: _,
                    ItemOperationMode: this.gdi,
                    IsSelectOn: !1,
                    SelectOnNum: 0,
                    StackId: 0
                };
                m.Count = r;
                m.StackId = e;
                this.RCi(m), t -= r, e++
            }
            m.Count = t;
            m.StackId = e;
            this.RCi(m)
        }
    }
    Xpt(t)
    {
        var e, i;
        t ? (e = t.GetRedDotDisableRule(); i = ModelManager_1.ModelManager.InventoryModel; this.Ddi(t), 1 !== e && 3 !== e || this.Rdi(t); 0 === t.GetItemDataType() ? (i.SaveNewCommonItemConfigIdList(), i.SaveRedDotCommonItemConfigIdList()) : (i.SaveNewAttributeItemUniqueIdList(), i.SaveRedDotAttributeItemUniqueIdList()); this.PCi(t); this.Adi(t); this.RefreshItemDescription(t); this.Kdi(); 1 === this.gdi && (this.xCi(t; this.fdi); this.fdi || this.VXS(t) || this.Xdi(!t.GetSelectOn(), t))) : this.wCi()
    }
    SCi(t, e)
    {
        var i = ConfigManager_1.ConfigManager.InventoryConfig;
        t = i.GetItemMainTypeConfig(t);
        s = t.Name;
        t = t.PackageId;
        i = i.GetPackageConfig(t);
        t = this.GetText(5);
        t = (LguiUtil_1.LguiUtil.SetLocalTextNew(t, s), e.length);
        s = i.Capacity;
        e = this.GetText(2);
        s <= t ? (e.SetText(`<color=red>${t}</color>/` + s), AudioSystem_1.AudioSystem.PostEvent("ui_inventory_capacity_full")) : e.SetText(t + "/" + s)
    }
    yCi(t)
    {
        var e = this.GetItem(4);
        i = this.GetLoopScrollViewComponent(6);
        e.SetUIActive(t), i.RootUIComp.SetUIActive(!t);
        this.BCi(), t && 1 === this.gdi && this.SetDestroyViewMode(0)
    }
    Kdi()
    {
        var t = ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex();
        this.Cdi[t] = this.JPt.GetSelectedGridIndex();
        this.ccM[t] = this.Kci?.GetUniqueId() ?? 0
    }
    PCi(t)
    {
        this.Kci && this.JPt.DeselectCurrentGridProxy();
        var e = this.cdi.indexOf(t);
        this.JPt.IsGridDisplaying(e) || this.JPt.ScrollToGridIndex(e);
        this.Kci = t;
        this.sdi = e, ModelManager_1.ModelManager.InventoryModel.SetSelectedItemViewData(t);
        this.JPt.SelectGridProxy(e, !0);
        this.JPt.RefreshGridProxy(e);
        this.RefreshItemTipsFunction(t)
    }
    Ddi(t)
    {
        if (t.RemoveNewItem(), !(0 < t.GetUniqueId()))
        {
            var e = this.ACi(t.GetConfigId());
            if (e)
                for (const i of e) i !== t && i.RemoveNewItem()
        }
    }
    Rdi(t)
    {
        if (t.RemoveRedDotItem(), !(0 < t.GetUniqueId()))
        {
            var e = this.ACi(t.GetConfigId());
            if (e)
                for (const i of e) i !== t && i.RemoveRedDotItem()
        }
    }
    Adi(t)
    {
        if (!(0 < t.GetUniqueId()))
        {
            var e;
            i = this.ACi(t.GetConfigId());
            if (i)
                for (const s of i) s !== t && (e = this.cdi.indexOf(s); this.JPt.RefreshGridProxy(e))
        }
    }
    RefreshItemTipsFunction(t)
    {
        var e = this.Kci.GetItemType();
        t = t.GetItemDataBase();
        i = (this.vxt.ClearButtonList(); this.G6a(t));
        this.mCi(i);
        13 === e ? !ModelManager_1.ModelManager.RouletteModel.IsExploreRouletteOpen() || i.includes(4) || i.includes(6) || this.Ydi() : 9 !== e && 2 !== e && (t.IsBuffEquipItem() ? this.Y4l(t) : this.cCi(t))
    }
    RefreshItemDescription(t)
    {
        var e = t.GetItemDataBase();
        i = e.GetConfigId();
        e = e.GetUniqueId();
        const s = ItemTipsUtilTool_1.ItemTipsComponentUtilTool.GetTipsDataById(i, e);
        switch (s.ShowPreview = !1, s instanceof ItemTipsDefine_1.TipsVisionData && (s.SelectedCount = 1 === this.gdi && t.GetSelectOn() ? t.GetSelectNum() : 0); this.vxt.SetPreviewVisible(-1 !== s.PreviewType); this.gdi)
        {
            case 1:
                var r = s.GetWayData ?? [];
                for (const s of r) s.Function = this.Jdi;
                s.GetWayData = r;
                this.vxt.RefreshTips(s);
                this.vxt.SetVisible(!0);
                this.vxt.SetTipsComponentLockButton(!1);
                break;
            case 0:
                this.vxt.RefreshTips(s);
                this.vxt.SetVisible(!0)
        }
        this.SPe.StopCurrentSequence()
    }
    wCi()
    {
        this.vxt.SetVisible(!1)
    }
    kdi(t, e)
    {
        t = this.TipsButtonIndexMap.get(t);
        t && this.vxt.SetButtonEnableByIndex(t, e)
    }
    fCi(t, e, i)
    {
        this.TipsButtonIndexMap.has(t) && (t = this.TipsButtonIndexMap.get(t); this.vxt.SetButtonTextByIndex(t, e, i))
    }
    Udi(t, e)
    {
        t = this.TipsButtonIndexMap.get(t);
        void 0 !== t && this.vxt.SetButtonRedDotVisible(t, e)
    }
    mCi(t)
    {
        let e = 0;
        var i = [];
        for (const r of t)
        {
            var s = this.TipsButtonRelationMap.get(r);
            if (!s) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 38, "背包Tips按钮功能设置错误"));
            s.Index = e;
            this.TipsButtonIndexMap.set(r, e), i.push(s), e++
        }
        this.vxt.RefreshButton(i)
    }
    tCi()
    {
        return this.Zdi.size === ItemViewDefine_1.MAX_DESTROY_MODE_COUNT
    }
    SetViewMode(t)
    {
        var e = this.gdi;
        i = (this.gdi = t; this.Zdi.clear(); this.GetButton(14));
        s = this.GetButton(20);
        r = this.GetExtendToggle(18);
        n = this.GetItem(15);
        o = this.GetText(16);
        h = this.GetText(17);
        t = (e !== this.gdi && this.pCi(e); this.Ivt.NeedCaptionSwitchWithToggle = 0 === this.gdi, ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex());
        switch (this.Ivt.SelectToggleByIndex(t, !0); this.LCi(); this.BCi(); this.gdi)
        {
            case 0:
                this.Ivt.SetCloseBtnShowState(!0), i.RootUIComp.SetUIActive(!1);
                this.vxt.SetButtonPanelVisible(!0), r.RootUIComp.SetUIActive(!1), s.RootUIComp.SetUIActive(!1);
                this.WGe.SetUiActive(!1);
                n.SetUIActive(!1);
                o.SetUIActive(!1);
                h.SetUIActive(!1);
                break;
            case 1:
                this.Ivt.SetTitle(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_ItemRecycle_text"));
                var a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_DestroyModeIcon");
                this.Ivt.SetTitleIcon(a);
                this.Ivt.SetCloseBtnShowState(!1), i.RootUIComp.SetUIActive(!0);
                this.vxt.SetButtonPanelVisible(!1), s.RootUIComp.SetUIActive(!0);
                n.SetUIActive(!0);
                this.bCi();
                h.SetUIActive(!0)
        }
        e !== this.gdi && this.UiViewSequence.PlaySequence(0 === e ? "DestroyShow" : "DestroyHide", !0)
    }
    SetDestroyViewMode(t)
    {
        this.zdi = t;
        var e = this.GetText(16);
        switch (this.zdi)
        {
            case 0:
                var i = ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex();
                i = this.ddi[i].Id;
                i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(i);
                i = void 0 !== i && i?.bFilterSortVisible;
                i || e.ShowTextNew("Text_ItemRecycleChooseTip_text");
                e.SetUIActive(!i);
                this.adi.SetUiActive(i);
                this.SetDestroyAllSelectedState(i);
                this.WGe.SetUiActive(!1);
                break;
            case 1:
                e.SetUIActive(!0);
                e.ShowTextNew("Text_ItemRecycleLimited_text");
                this.WGe.SetUiActive(!1);
                this.adi.SetUiActive(!1);
                this.SetDestroyAllSelectedState(!1);
                break;
            case 2:
                e.SetUIActive(!1);
                this.WGe.SetUiActive(!0);
                this.adi.SetUiActive(!1);
                this.SetDestroyAllSelectedState(!1)
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Inventory", 38, "切换摧毁模式表现", ["Mode";
this.zdi.toString()])
    }
    xCi(t, e)
    {
        var i = !t.IsItemCanDestroy();
        if (i) this.SetDestroyViewMode(e ? 0 : 1);
        else switch (t.GetItemDataType())
        {
            case 0:
                this.SetDestroyViewMode(e ? 0 : 2), e || this.qCi(t);
                break;
            case 2:
            case 3:
                this.SetDestroyViewMode(0)
        }
    }
    Xdi(t, e)
    {
        if (e)
            if (this.tCi() && t) ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("ItemDestroyCountLimit");
            else if (e.IsItemCanDestroy())
        {
            var i;
            s = this.cdi.indexOf(e);
            if (!(s < 0))
            {
                for (const r of Array.from(this.Zdi.values()))
                    if (r.IsEqual(e, !0))
                    {
                        this.Zdi.delete(r);
                        break
                    } t ? (this.Zdi.add(e); i = this.HXS(e); e.SetSelectNum(i)) : e.SetSelectNum(0);
                e.SetSelectOn(t);
                this.JPt.RefreshGridProxy(s);
                this.GCi(t, e)
            }
        }
        else 1 !== this.zdi && this.SetDestroyViewMode(1)
    }
    jXS(t)
    {
        if (3 === t.GetItemDataType())
        {
            t = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(t.GetUniqueId());
            if (void 0 !== t && t.IsStack()) return t
        }
    }
    HXS(t)
    {
        t = this.jXS(t);
        return void 0 !== t ? t.GetStackCount() : 1
    }
    VXS(e)
    {
        var t, i;
        s = this.jXS(e);
        return void 0 !== s && (e.IsItemCanDestroy() ? this.tCi() && !e.GetSelectOn() ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("ItemDestroyCountLimit") : (t = e.GetSelectOn() ? e.GetSelectNum() : 0, (i = new PhantomStackCountPopupView_1.PhantomStackCountPopupData).IncId = e.GetUniqueId(); i.MaxCount = s.GetStackCount(); i.MinCount = 0; i.InitCount = 0 < t ? t : 1; i.OnConfirm = t =>
        {
            this.$XS(e, t)
        }, UiManager_1.UiManager.OpenView("PhantomStackCountPopupView", i)) : 1 !== this.zdi && this.SetDestroyViewMode(1), !0)
    }
    $XS(t, e)
    {
        var i = this.cdi.indexOf(t);
        if (!(i < 0))
        {
            for (const r of Array.from(this.Zdi.values()))
                if (r.IsEqual(t, !0))
                {
                    this.Zdi.delete(r);
                    break
                } var s = 0 < e;
            s && this.Zdi.add(t);
            t.SetSelectNum(e);
            t.SetSelectOn(s);
            this.JPt.RefreshGridProxy(i);
            this.GCi(s, t);
            this.Kci === t && this.RefreshItemDescription(t)
        }
    }
    GCi(t, e)
    {
        switch (this.bCi(); this.zdi)
        {
            case 0:
                t && this.xCi(e, !1);
                break;
            case 2:
                t ? this.qCi(this.Kci) : this.SetDestroyViewMode(0)
        }
    }
    SetDestroyAllSelectedState(t, e)
    {
        var i = this.GetExtendToggle(18);
        void 0 !== t && i.RootUIComp.SetUIActive(t), void 0 !== e && i.SetToggleState(e ? 1 : 0, !1)
    }
    bCi()
    {
        var t = this.Zdi.size;
        e = this.GetText(17);
        LguiUtil_1.LguiUtil.SetLocalTextNew(e, "Text_ItemRecycleChosenTotal_text", t.toString(), ItemViewDefine_1.MAX_DESTROY_MODE_COUNT.toString())
    }
    BCi()
    {
        var t = this.GetButton(13);
        e = 1 === this.gdi;
        i = 0 <= this.JPt.NCi;
        t.RootUIComp.SetUIActive(!e && i && this.PRy())
    }
    qCi(t)
    {
        t && (t = {
            MaxNumber: t.GetCount(),
            GetExchangeTableText: this.KGe,
            ValueChangeFunction: this.QGe
        }; this.WGe.Init(t))
    }
    Tud()
    {
        if (this.OpenParam)
            if ("number" != typeof this.OpenParam) Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 88, "跳转参数类型错误");
            else
            {
                var t = this.OpenParam;
                e = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(t);
                if (e)
                {
                    const i = e.GetMainType();
                    e = this.ddi.findIndex(t => t.Id === i); -
                    1 !== e ? ModelManager_1.ModelManager.InventoryModel.SetSelectedTypeIndex(e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Inventory", 88, "要定位的物品找不到对应页签", ["uniqueId", t], ["mainType", i])
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Inventory", 88, "要定位的背包物品不存在", ["uniqueId", t])
            }
    }
    Eud(t)
    {
        if (this.OpenParam)
            if ("number" != typeof this.OpenParam) Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 88, "跳转参数类型错误");
            else
            {
                const e = this.OpenParam;
                t = t.findIndex(t => t.GetUniqueId() === e); -
                1 !== t ? this.bud(t, e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Inventory", 88, "要定位的物品找不到对应格子", ["uniqueId", e]);
                this.OpenParam = void 0
            }
    }
    bud(t, e)
    {
        var i = ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex();
        this.Cdi[i] = t;
        this.ccM[i] = e
    }
    GetGuideUiItemAndUiItemForShowEx(t)
    {
        return "Filter" === t[0] && (t = this.adi.GetFilterToggleItem()) ? [t, t] : void 0
    }
}
exports.InventoryView = InventoryView;
//# sourceMappingURL=InventoryView.js.map
