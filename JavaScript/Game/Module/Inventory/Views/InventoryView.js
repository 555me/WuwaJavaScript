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
InventoryMediumItemGrid_1 = require("./InventoryMediumItemGrid");
ItemExpiredAutoConvertTipsViewDefine_1 = require("./ItemExpiredAutoConvertTipsViewDefine");
ItemViewDefine_1 = require("./ItemViewDefine");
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
        this.ydi = e =>
        {
            this.IsInvalidItemViewShow ? this.InvalidItemTempList.push(e) : this.Idi(e)
        };
        this.Xqp = (e, t) =>
        {
            var i = new ItemExpiredAutoConvertTipsViewDefine_1.ItemExpiredAutoConvertTipsViewDefine;
            i.BeforeItemList = e;
            i.AfterItemList = t;
            i.TitleText = "AutoConvertText_1";
            i.BeforeTitleText = "AutoConvertText_2";
            i.AfterTitleText = "AutoConvertText_3";
            i.OnConfirmCallBack = () =>
            {
                this.Yqp()
            };
            this.Qqp.push(i);
            this.Yqp()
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
            var e;
            t = ModelManager_1.ModelManager.InventoryModel;
            i = t.GetSelectedItemData();
            i && (this.Ddi(i); 2 === i.GetRedDotDisableRule() && this.Rdi(i); 0 === (e = i.GetItemDataType()) ? (t.SaveNewCommonItemConfigIdList(), t.SaveRedDotCommonItemConfigIdList()) : (t.SaveNewAttributeItemUniqueIdList(), t.SaveRedDotAttributeItemUniqueIdList()), 0 <= (t = this.cdi.indexOf(i)) && this.JPt.RefreshGridProxy(t); this.Udi(0, !1); this.Adi(i); 18 === e ? ControllerHolder_1.ControllerHolder.SkinController.SkipToCalabashSkinView(i.GetConfigId()) : ControllerHolder_1.ControllerHolder.InventoryController.TryUseItem(i.GetConfigId(), 1))
        };
        this.OnClickedSpecialItemFuncUseButton = () =>
        {
            var e = ModelManager_1.ModelManager.InventoryModel;
            t = e.GetSelectedItemData();
            t && (this.Ddi(t); 2 === t.GetRedDotDisableRule() && this.Rdi(t); 0 === t.GetItemDataType() ? (e.SaveNewCommonItemConfigIdList(), e.SaveRedDotCommonItemConfigIdList()) : (e.SaveNewAttributeItemUniqueIdList(), e.SaveRedDotAttributeItemUniqueIdList()); this.Adi(t), ControllerHolder_1.ControllerHolder.SpecialItemController.AutoEquipOrUnEquipSpecialItem(t.GetConfigId())) && UiManager_1.UiManager.ResetToBattleView()
        };
        this.OnClickedWeaponCultivateButton = () =>
        {
            var e = ModelManager_1.ModelManager.InventoryModel.GetSelectedItemData();
            e && SkipTaskManager_1.SkipTaskManager.Run(4; e.GetUniqueId())
        };
        this.OnClickedVisionCultivateButton = () =>
        {
            var e = ModelManager_1.ModelManager.InventoryModel.GetSelectedItemData();
            e && SkipTaskManager_1.SkipTaskManager.Run(5; e.GetUniqueId())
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
            var e = ConfigManager_1.ConfigManager.SpecialItemConfig.GetConfig(this.Kci?.GetConfigId() ?? 0);
            e = 0 < (e?.Parameters?.length ?? 0) ? parseInt(e?.Parameters[0] ?? "0") : 0;
            ControllerHolder_1.ControllerHolder.QuestReviewController.OpenQuestReview(e)
        };
        this.wCy = () =>
        {
            var e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(MusicalInstrumentDefine_1.GUQIN_ITEM_ID).RestrictConditionGroupId;
            if (void 0 !== e && 0 < e && ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(e.toString(), void 0, !1)) return void((e = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(e)) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(e));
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
        this.Gdi = e =>
        {
            this.Bdi()
        };
        this.Ndi = e =>
        {
            this.Bdi()
        };
        this.Uft = (e, t, i) =>
        {
            this.Odi(), ConfigManager_1.ConfigManager.BuffItemConfig.IsBuffItem(e) && (e = ModelManager_1.ModelManager.BuffItemModel.GetBuffItemRemainCdTime(e); this.kdi(0, e <= 0))
        };
        this.X4l = (e, t) =>
        {
            var i;
            this.Kci && (i = this.Kci.GetItemDataBase()).IsBuffEquipItem() && this.Y4l(i)
        };
        this.e9e = (e, t) =>
        {};
        this.$Ge = e =>
        {
            "UseBuffItemView" === e && (this.SPe.StopSequenceByKey("Tc"); this.SPe.PlaySequencePurely("Tc", !1, !0); e = this.cdi[this.sdi]) && this.Xpt(e)
        };
        this.zze = () =>
        {
            this.Fdi()
        };
        this.I3a = t =>
        {
            var i = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(t);
            if (i)
                for (let e = 0; e < this.cdi.length; e++)
                {
                    var s = this.cdi[e];
                    if (s.GetUniqueId() === t)
                    {
                        s.SetIsLock(i.GetIsLock());
                        s.SetIsDeprecate(i.GetIsDeprecated()), s.RemoveNewItem();
                        this.JPt.RefreshGridProxy(e);
                        break
                    }
                }
        };
        this.GGu = e =>
        {
            var t = ModelManager_1.ModelManager.InventoryModel;
            i = new Set(e);
            for (let e = 0; e < this.cdi.length; e++)
            {
                var s;
                r = this.cdi[e];
                i.has(r.GetUniqueId()) && (s = t.GetAttributeItemData(r.GetUniqueId())) && (r.SetIsLock(s.GetIsLock()); r.SetIsDeprecate(s.GetIsDeprecated()), r.RemoveNewItem(); this.JPt.RefreshGridProxy(e))
            }
        };
        this.FNt = (e, t, i) =>
        {
            this.fdi = !0;
            let s = e;
            if (0 === this.gdi && (s = this.TQp(s)); 1 === this.gdi && (s.sort(this.SortViewDataSelectOn); this.SetDestroyAllSelectedState(void 0, !1)); this.cdi = s; this.jNt(s); this.pdi) this.Eud(s);
            this.Xpt(this.Hdi());
            else if (1 === i) this.Xpt(s[0]);
            else
            {
                let e = void 0;
                this.Kci && this.cdi.includes(this.Kci) && (e = this.Kci);
                this.Xpt(e ?? s[0])
            }
            this.fdi = !1;
            this.pdi = !1
        };
        this.cHe = () =>
        {
            var e = new InventoryMediumItemGrid_1.InventoryMediumItemGrid;
            return e.BindOnItemButtonClickedCallback(this.BTt), e
        };
        this.jdi = (e, t) =>
        {
            return new CommonTabItem_1.CommonTabItem
        };
        this.Wdi = e =>
        {
            var t = ModelManager_1.ModelManager.InventoryModel;
            t.GetSelectedTypeIndex() !== e && (this.Kdi(); t.SetSelectedTypeIndex(e); this.Qdi(e); 1 === e) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "InventoryPhantomTab")
        };
        this.yqe = e =>
        {
            e = this.ddi[e];
            return new CommonTabData_1.CommonTabData(e.Icon, new CommonTabTitleData_1.CommonTabTitleData(e.Name))
        };
        this.BTt = e =>
        {
            var t;
            this.Kci === e ? (t = this.cdi.indexOf(e); this.JPt.DeselectCurrentGridProxy(!1); this.JPt.SelectGridProxy(t); 1 === this.gdi && this.Xdi(!e.GetSelectOn(), e)) : this.Xpt(e)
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
                    const a = [];
                    var e;
                    n = Array.from(this.Zdi.values());
                    o = (n.sort(this.SortViewDataConfigId), n.length);
                    for (let t = 0; t < o; t++)
                    {
                        let e = 0;
                        for (; t + 1 < o && n[t].GetConfigId() === n[t + 1].GetConfigId() && 0 === n[t].GetUniqueId() && 0 === n[t + 1].GetUniqueId();) e += n[t].GetSelectNum(), t++;
                        var h = {
                            L8n: n[t].GetConfigId(),
                            b9n: n[t].GetUniqueId(),
                            m9n: e + n[t].GetSelectNum()
                        };
                        a.push(h), 0 < h.b9n && ModelManager_1.ModelManager.VisionEquipGroupModel.CheckVisionListIfInGroup([h.b9n]) && (i = !0), 4 <= n[t].GetQuality() && (r = !0), (i || !s && r) && (s = !0)
                    }
                    const t = () =>
                    {
                        ControllerHolder_1.ControllerHolder.InventoryController.ItemDestructPreviewRequest(a)
                    };
                    if (ModelManager_1.ModelManager.InventoryModel.IsConfirmDestruction || !s) t();
                    else
                    {
                        const _ = () =>
                        {
                            var e;
                            r ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(167)).HasToggle = !0; e.ToggleText = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_ItemRecycleConfirmToggle_text"); e.SetToggleFunction(this.RMt), e.FunctionMap.set(2, t), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) : t()
                        };
                        i ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(247)).FunctionMap.set(2, () =>
                        {
                            _()
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) : _()
                    }
                }
        };
        this.RMt = e =>
        {
            ModelManager_1.ModelManager.InventoryModel.IsConfirmDestruction = e
        };
        this.eCi = e =>
        {
            if (1 === this.gdi)
            {
                var t = e;
                if (!this.tCi() || !t)
                    for (const i of this.cdi)
                        if (i.IsItemCanDestroy() && 0 !== i.GetUniqueId() && this.Xdi(t, i); this.tCi() && t) break
            }
        };
        this.Kqu = () =>
        {
            let e = this.Kci?.GetUniqueId() ?? 0;
            3 !== this.Kci?.GetItemDataType() && (e = 0), UiManager_1.UiManager.OpenView("PhantomManageView", e)
        };
        this.g_C = () =>
        {
            ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashRootView("VisionRecoveryTabView")
        };
        this.omC = () =>
        {
            ControllerHolder_1.ControllerHolder.InventoryController.OpenManageConfigNewView()
        };
        this.SortViewDataSelectOn = (e, t) =>
        {
            e = e.GetSelectOn() ? 1 : 0;
            return (t.GetSelectOn() ? 1 : 0) - e
        };
        this.SortViewDataConfigId = (e, t) => e.GetConfigId() - t.GetConfigId();
        this.KGe = e =>
        {
            var t = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById("ItemRecycleCount");
            return new LguiUtil_1.TableTextArgNew(t, e)
        };
        this.QGe = e =>
        {
            var t;
            !this.Kci || (t = this.cdi.indexOf(this.Kci)) < 0 || (this.Kci.SetSelectNum(e); this.JPt.RefreshGridProxy(t))
        }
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
            Function: this.wCy,
            Text: "HotKeyText_UseItemTips_Name",
            Index: 0
        })
    }
    async OnBeforeStartAsync()
    {
        var e = this.GetItem(9);
        t = this.GetItem(10);
        i = (this._di = new CommonCurrencyItem_1.CommonCurrencyItem; this.udi = new CommonCurrencyItem_1.CommonCurrencyItem; this.GetItem(11));
        e = (this.vxt = new ItemTipsWithButton_1.ItemTipsWithButtonComponent, await this._di.CreateByActorAsync(e.GetOwner()), await this.udi.CreateByActorAsync(t.GetOwner()), await this.vxt.CreateByActorAsync(i.GetOwner()); this.Iud(); this.Tud(), ModelManager_1.ModelManager.InventoryModel);
        t = e.GetSelectedTypeIndex();
        i = (this.Kci = e.GetSelectedItemData(); this.sdi = 0; this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem); this.GetItem(19));
        e = (this.WGe = new NumberSelectComponent_1.NumberSelectComponent(i); this.WGe.SetMinValue(1); this.WGe.SetUiActive(!1); this.GetExtendToggle(18)?.RootUIComp.SetUIActive(!1); this.iCi(), await this.oCi(t); this.rCi(); this.nCi(); this.sCi(); this.Fdi(); this.Cdi = new Array(this.ddi.length).fill(0); this.GetItem(8));
        i = e.GetWidth();
        t = e.GetHeight();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Inventory", 38, "背包物品滚动框ViewPort尺寸：", ["宽度", i], ["高度", t]);
        this.PEv()
    }
    PEv()
    {
        this._di && this.udi && ModelManager_1.ModelManager.InventoryModel.SupportInventoryViewShowCurrency() && (this._di.ShowAsync(); this.udi.ShowAsync())
    }
    OnStart()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionRefineSubNeedAck)
    }
    OnAfterPlayStartSequence()
    {
        var e = this.Ivt.GetSelectedIndex();
        this.Ivt.ScrollToToggleByIndex(e)
    }
    OnBeforeShow()
    {
        var e = ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex();
        this.Ivt.SelectToggleByIndex(e, !0);
        this.Qdi(e)
    }
    OnAfterShow()
    {
        this.aCi();
        this.hCi()
    }
    OnBeforeDestroy()
    {
        for (const t of this.xmi) t.Destroy();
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
        this.Ivt && (this.Ivt.Destroy(); this.Ivt = void 0);
        var e = ModelManager_1.ModelManager.InventoryModel;
        e.SaveNewCommonItemConfigIdList(), e.SaveNewAttributeItemUniqueIdList(), e.SaveRedDotCommonItemConfigIdList(), e.SaveRedDotAttributeItemUniqueIdList()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddWeaponItemList; this.wdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddPhantomItemList; this.bdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRemoveWeaponItem; this.Gdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRemovePhantomItem; this.Ndi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueChange; this.I3a), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueBatchChange; this.GGu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUseBuffItem; this.Uft), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEquipBuffItemUpdate; this.X4l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemUse; this.e9e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TriggerUiTimeDilation; this.zze), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSpecialItemUpdate; this.$di), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NotifyInvalidItem; this.ydi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NotifyExpireConvertItem; this.Xqp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleDevTargetRoleIdChange; this.IQp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleDevelopNeedItemsChanged; this.IQp)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddWeaponItemList; this.wdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddPhantomItemList; this.bdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRemoveWeaponItem; this.Gdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRemovePhantomItem; this.Ndi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueChange; this.I3a), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueBatchChange; this.GGu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUseBuffItem; this.Uft), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEquipBuffItemUpdate; this.X4l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemUse; this.e9e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TriggerUiTimeDilation; this.zze), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSpecialItemUpdate; this.$di), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NotifyInvalidItem; this.ydi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NotifyExpireConvertItem; this.Xqp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleDevTargetRoleIdChange; this.IQp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleDevelopNeedItemsChanged; this.IQp)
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
        var e = [];
        for (const s of this.ldi.values())
        {
            var t;
            i = s.ItemConfigId;
            for (let e = 0; e < this.cdi.length; e++) this.cdi[e].GetConfigId() === i && this.JPt.IsGridDisplaying(e) && (t = this.JPt.UnsafeGetGridProxy(e)) && t.RefreshCoolDown();
            s.GetBuffItemRemainCdTime() <= 0 && e.push(i)
        }
        for (const r of e) this.ldi.delete(r);
        r === this.Kci.GetConfigId() && this.kdi(0, !0)
    }
    hCi()
    {
        ControllerHolder_1.ControllerHolder.InventoryController.InvalidItemCheckRequest()
    }
    uCi()
    {
        var e = this.InvalidItemTempList.pop();
        e && this.Idi(e)
    }
    Idi(e)
    {
        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(174);
        t.IsMultipleView = !0;
        t.ItemIdMap = e;
        t.SetCloseFunction(() =>
        {
            this.IsInvalidItemViewShow = !1;
            this.uCi()
        });
        this.IsInvalidItemViewShow = !0, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    Yqp()
    {
        var e = this.Qqp.pop();
        e && this.zqp(e)
    }
    zqp(e)
    {
        UiManager_1.UiManager.OpenView("ItemExpiredAutoConvertTipsView", e)
    }
    Bdi()
    {
        this.SetViewMode(this.gdi);
        this.aCi()
    }
    Fdi()
    {
        var e;
        !TimerSystem_1.GameplayTimerSystem.Has(this.hdi) || (e = Time_1.Time.TimeDilation) <= 0 || TimerSystem_1.GameplayTimerSystem.ChangeDilation(this.hdi, e)
    }
    cCi(e)
    {
        var t = e.GetConfigId();
        i = e.GetIsShowUseButton();
        s = (i && this.mCi([0]), e.IsBuffItem());
        s && i && (s = ModelManager_1.ModelManager.BuffItemModel.GetBuffItemRemainCdTime(t); this.kdi(0, s <= 0));
        2 === e.GetRedDotDisableRule() ? this.Udi(0, e.HasRedDot()) : this.Udi(0, !1)
    }
    Y4l(e)
    {
        var t = e.IsBuffEquippedItem();
        let i = t ? "Mask_Remove_01" : "Mask_Wear_01";
        t || ModelManager_1.ModelManager.BuffItemModel.IsEquippedBuffCategory(ConfigManager_1.ConfigManager.BuffItemConfig.GetBuffEquipItemCategory(e.GetConfigId())) && (i = "Instead");
        this.fCi(5, i)
    }
    G6a(e)
    {
        var t = new Array;
        if (this.Kci) switch (this.Kci.GetItemType())
        {
            case 13:
                var i = ConfigManager_1.ConfigManager.SpecialItemConfig.GetConfig(e.GetConfigId());
                if (0 < i.UseButtonAdditionParam.length)
                    for (const s of i.UseButtonAdditionParam) 1 === s && !ModelManager_1.ModelManager.RouletteModel.IsExploreRouletteOpen() || t.push(s);
                else ModelManager_1.ModelManager.RouletteModel.IsExploreRouletteOpen() && 0 === i.SpecialItemType && t.push(1);
                break;
            case 2:
                t.push(2);
                break;
            case 9:
                t.push(3);
                break;
            default:
                i = e;
                i.GetConfig().ShowUseButton && (i.IsBuffEquipItem() ? t.push(5) : t.push(0))
        }
        return t
    }
    Ydi()
    {
        if (this.Kci)
        {
            var t = this.Kci.GetConfigId();
            i = ModelManager_1.ModelManager.SpecialItemModel.GetEquipSpecialItemId();
            let e = void 0;
            e = t === i ? "UnEquip" : void 0 !== i ? "Instead" : "Equip";
            this.fCi(1, e)
        }
    }
    sCi()
    {
        this.adi = new FilterSortEntrance_1.FilterSortEntrance(this.GetItem(12); this.FNt)
    }
    pCi(e)
    {
        for (const i of this.ddi)
        {
            var t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(i.Id);
            t = 0 === e ? t.UseWayId : t.DestroyUseWayId;
            this.adi.ClearData(t)
        }
    }
    vCi(e)
    {
        var t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(e);
        i = void 0 !== t && t?.bFilterSortVisible;
        let s = 0;
        var r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(e);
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
        t = this.MCi(e);
        this.ECi(s, t);
        this.SCi(e, t)
    }
    NJu(e)
    {
        this.SetButtonUiActive(21; 3 === e && 0 === this.gdi);
        var t = ModelManager_1.ModelManager.FunctionModel.IsOpen(InventoryDefine_1.MANAGE_CONFIG_FUNCTION_ID);
        this.SetButtonUiActive(22, t && 3 === e && 0 === this.gdi);
        this.SetButtonUiActive(23, t && 3 === e && 0 === this.gdi)
    }
    ECi(e, t)
    {
        var i = 0 === this.gdi ? 1 : 2;
        this.adi.UpdateDataWithConfig(e, i, t)
    }
    RQp()
    {
        var e = ModelManager_1.ModelManager.RoleDevelopModel;
        return !(!e || 0 === e.DevTargetRoleId) && ModelManager_1.ModelManager.InventoryModel.IsResourceOrMaterialTab()
    }
    TQp(e)
    {
        if (!this.RQp()) return e;
        var t = ModelManager_1.ModelManager.RoleDevelopModel;
        i = [];
        s = [];
        for (const r of e)(0 < t.GetDevelopRoleNeedItemDeficitCount(r.GetConfigId()) ? i : s).push(r);
        return i.push(...s), i
    }
    Hdi()
    {
        var e = ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex();
        e = this.Cdi[e];
        return this.cdi.length > e ? this.cdi[e] : 0 < this.cdi.length ? this.cdi[0] : void 0
    }
    jNt(e)
    {
        var t;
        this.JPt && (t = e.length; this.JPt.RefreshByData(e, void 0, () =>
        {
            this.yCi(e.length <= 0)
        }, !0), t <= 0) && ModelManager_1.ModelManager.InventoryModel.SetSelectedItemViewData(void 0)
    }
    nCi()
    {
        var e = this.GetItem(7);
        t = e.GetOwner();
        e.SetUIActive(!0);
        this.JPt = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(6), t; this.cHe);
        e.SetUIActive(!1)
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
        this.ddi.length <= 0 || this.ddi.sort((e, t) => e.SequenceId - t.SequenceId)
    }
    async oCi(e)
    {
        var t = new CommonTabComponentData_1.CommonTabComponentData(this.jdi; this.Wdi; this.yqe);
        t = (this.Ivt = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(1), t; this.Vgt); this.ICi(this.ddi));
        await this.Ivt.RefreshTabItemAsync(t);
        this.Ivt.SelectToggleByIndex(e, !0);
        this.Ivt.GetTabItemByIndex(1)
    }
    ICi(e)
    {
        var t = e.length;
        i = this.Ivt.CreateTabItemDataByLength(t);
        for (let e = 0; e < t; e++)
        {
            var s = this.ddi[e];
            s && (i[e].RedDotName = this.TCi(s.Id))
        }
        return i
    }
    TCi(e)
    {
        let t = void 0;
        switch (e)
        {
            case 0:
                t = "InventoryVirtual";
                break;
            case 1:
                t = "InventoryCommon";
                break;
            case 2:
                t = "InventoryWeapon";
                break;
            case 3:
                t = "InventoryPhantom";
                break;
            case 4:
                t = "InventoryCollection";
                break;
            case 5:
                t = "InventoryMaterial";
                break;
            case 6:
                t = "InventoryMission";
                break;
            case 7:
                t = "InventorySpecial";
                break;
            case 8:
                t = "InventoryCard"
        }
        return t
    }
    LCi()
    {
        var e = ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex();
        this.Qdi(e)
    }
    Qdi(e)
    {
        this.pdi = !0;
        e = this.ddi[e].Id;
        this.vCi(e);
        this.NJu(e);
        this.Odi();
        this.JCC()
    }
    MCi(e)
    {
        this._Ci();
        var t, i, s;
        r = ModelManager_1.ModelManager.InventoryModel;
        for (const n of r.GetItemDataBaseByMainType(e)) n.IsShowInInventory() && (n instanceof CommonItemData_1.CommonItemData ? (s = n.GetMaxStackCount()) <= 0 || (t = n.GetConfig()) && (i = n.GetConfigId(); this.DCi(t.Id; n.GetCount(), s, t.QualityId, !1, !1, r.IsNewCommonItem(i), r.IsCommonItemHasRedDot(i), n)) : (s = n.GetItemViewDataInfo(this.gdi)) && this.RCi(s));
        return this.cdi
    }
    _Ci()
    {
        this.cdi.length = 0;
        this.mdi.clear()
    }
    aCi()
    {
        if (this.ddi)
        {
            var e = [];
            for (const o of this.ddi)
            {
                var t = ModelManager_1.ModelManager.InventoryModel.GetInventoryItemGridCountByMainType(o.Id);
                i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(o.Id);
                s = i.PackageId;
                ConfigManager_1.ConfigManager.InventoryConfig.GetPackageConfig(s).Capacity <= t && 3 !== o.Id && (s = i.Name; t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(s) + " ", e.push(t))
            }
            if (this.JCC(), !ControllerHolder_1.ControllerHolder.InventoryController.CheckAndShowPhantomTips())
                if (!this.vdi && 0 < e.length)
                {
                    var r = new StringBuilder_1.StringBuilder;
                    for (const h of e) r.Append(h);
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
        var e = ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex();
        e = this.ddi[e];
        t = ModelManager_1.ModelManager.InventoryModel.GetInventoryItemGridCountByMainType(e.Id);
        i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(e.Id).PackageId;
        i = ConfigManager_1.ConfigManager.InventoryConfig.GetPackageConfig(i).Capacity <= t && 3 !== e.Id;
        this.Mdi !== i && (this.UCi(i); this.Mdi = i)
    }
    UCi(e)
    {
        e ? this.UiViewSequence.PlaySequence("Notice") : this.UiViewSequence.StopSequenceByKey("Notice", void 0, !0)
    }
    RCi(e)
    {
        var t = new ItemViewData_1.ItemViewData(e);
        for (const s of Array.from(this.Zdi.values()))
            if (s.IsEqual(t, !0))
            {
                t.SetSelectOn(s.GetSelectOn());
                t.SetSelectNum(s.GetSelectNum());
                break
            } this.cdi.push(t);
        e = e.ConfigId;
        let i = this.mdi.get(e);
        return i || (i = new Set; this.mdi.set(e, i)), i.add(t), t
    }
    ACi(e)
    {
        return this.mdi.get(e)
    }
    DCi(i, s, r, n, o, h, a, _, v)
    {
        if (!(r <= 0))
        {
            let e = s;
            t = 0;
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
            for (; 0 < e - r;)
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
                m.StackId = t;
                this.RCi(m), e -= r, t++
            }
            m.Count = e;
            m.StackId = t;
            this.RCi(m)
        }
    }
    Xpt(e)
    {
        var t, i;
        e ? (t = e.GetRedDotDisableRule(); i = ModelManager_1.ModelManager.InventoryModel; this.Ddi(e), 1 !== t && 3 !== t || this.Rdi(e); 0 === e.GetItemDataType() ? (i.SaveNewCommonItemConfigIdList(), i.SaveRedDotCommonItemConfigIdList()) : (i.SaveNewAttributeItemUniqueIdList(), i.SaveRedDotAttributeItemUniqueIdList()); this.PCi(e); this.Adi(e); this.RefreshItemDescription(e); this.Kdi(); 1 === this.gdi && (this.xCi(e; this.fdi); this.fdi || this.Xdi(!e.GetSelectOn(), e))) : this.wCi()
    }
    SCi(e, t)
    {
        var i = ConfigManager_1.ConfigManager.InventoryConfig;
        e = i.GetItemMainTypeConfig(e);
        s = e.Name;
        e = e.PackageId;
        i = i.GetPackageConfig(e);
        e = this.GetText(5);
        e = (LguiUtil_1.LguiUtil.SetLocalTextNew(e, s), t.length);
        s = i.Capacity;
        t = this.GetText(2);
        s <= e ? (t.SetText(`<color=red>${e}</color>/` + s), AudioSystem_1.AudioSystem.PostEvent("ui_inventory_capacity_full")) : t.SetText(e + "/" + s)
    }
    yCi(e)
    {
        var t = this.GetItem(4);
        i = this.GetLoopScrollViewComponent(6);
        t.SetUIActive(e), i.RootUIComp.SetUIActive(!e);
        this.BCi(), e && 1 === this.gdi && this.SetDestroyViewMode(0)
    }
    Kdi()
    {
        var e = ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex();
        this.Cdi[e] = this.JPt.GetSelectedGridIndex()
    }
    PCi(e)
    {
        this.Kci && this.JPt.DeselectCurrentGridProxy();
        var t = this.cdi.indexOf(e);
        this.JPt.IsGridDisplaying(t) || this.JPt.ScrollToGridIndex(t);
        this.Kci = e;
        this.sdi = t, ModelManager_1.ModelManager.InventoryModel.SetSelectedItemViewData(e);
        this.JPt.SelectGridProxy(t, !0);
        this.JPt.RefreshGridProxy(t);
        this.RefreshItemTipsFunction(e)
    }
    Ddi(e)
    {
        if (e.RemoveNewItem(), !(0 < e.GetUniqueId()))
        {
            var t = this.ACi(e.GetConfigId());
            if (t)
                for (const i of t) i !== e && i.RemoveNewItem()
        }
    }
    Rdi(e)
    {
        if (e.RemoveRedDotItem(), !(0 < e.GetUniqueId()))
        {
            var t = this.ACi(e.GetConfigId());
            if (t)
                for (const i of t) i !== e && i.RemoveRedDotItem()
        }
    }
    Adi(e)
    {
        if (!(0 < e.GetUniqueId()))
        {
            var t;
            i = this.ACi(e.GetConfigId());
            if (i)
                for (const s of i) s !== e && (t = this.cdi.indexOf(s); this.JPt.RefreshGridProxy(t))
        }
    }
    RefreshItemTipsFunction(e)
    {
        var t = this.Kci.GetItemType();
        e = e.GetItemDataBase();
        i = (this.vxt.ClearButtonList(); this.G6a(e));
        this.mCi(i);
        13 === t ? !ModelManager_1.ModelManager.RouletteModel.IsExploreRouletteOpen() || i.includes(4) || i.includes(6) || this.Ydi() : 9 !== t && 2 !== t && (e.IsBuffEquipItem() ? this.Y4l(e) : this.cCi(e))
    }
    RefreshItemDescription(e)
    {
        var e = e.GetItemDataBase();
        t = e.GetConfigId();
        e = e.GetUniqueId();
        const i = ItemTipsUtilTool_1.ItemTipsComponentUtilTool.GetTipsDataById(t, e);
        switch (i.ShowPreview = !1; this.vxt.SetPreviewVisible(-1 !== i.PreviewType); this.gdi)
        {
            case 1:
                var s = i.GetWayData ?? [];
                for (const i of s) i.Function = this.Jdi;
                i.GetWayData = s;
                this.vxt.RefreshTips(i);
                this.vxt.SetVisible(!0);
                this.vxt.SetTipsComponentLockButton(!1);
                break;
            case 0:
                this.vxt.RefreshTips(i);
                this.vxt.SetVisible(!0)
        }
        this.SPe.StopCurrentSequence()
    }
    wCi()
    {
        this.vxt.SetVisible(!1)
    }
    kdi(e, t)
    {
        e = this.TipsButtonIndexMap.get(e);
        e && this.vxt.SetButtonEnableByIndex(e, t)
    }
    fCi(e, t, i)
    {
        this.TipsButtonIndexMap.has(e) && (e = this.TipsButtonIndexMap.get(e); this.vxt.SetButtonTextByIndex(e, t, i))
    }
    Udi(e, t)
    {
        e = this.TipsButtonIndexMap.get(e);
        void 0 !== e && this.vxt.SetButtonRedDotVisible(e, t)
    }
    mCi(e)
    {
        let t = 0;
        var i = [];
        for (const r of e)
        {
            var s = this.TipsButtonRelationMap.get(r);
            if (!s) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 38, "背包Tips按钮功能设置错误"));
            s.Index = t;
            this.TipsButtonIndexMap.set(r, t), i.push(s), t++
        }
        this.vxt.RefreshButton(i)
    }
    tCi()
    {
        return this.Zdi.size === ItemViewDefine_1.MAX_DESTROY_MODE_COUNT
    }
    SetViewMode(e)
    {
        var t = this.gdi;
        i = (this.gdi = e; this.Zdi.clear(); this.GetButton(14));
        s = this.GetButton(20);
        r = this.GetExtendToggle(18);
        n = this.GetItem(15);
        o = this.GetText(16);
        h = this.GetText(17);
        e = (t !== this.gdi && this.pCi(t); this.Ivt.NeedCaptionSwitchWithToggle = 0 === this.gdi, ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex());
        switch (this.Ivt.SelectToggleByIndex(e, !0); this.LCi(); this.BCi(); this.gdi)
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
        t !== this.gdi && this.UiViewSequence.PlaySequence(0 === t ? "DestroyShow" : "DestroyHide", !0)
    }
    SetDestroyViewMode(e)
    {
        this.zdi = e;
        var t = this.GetText(16);
        switch (this.zdi)
        {
            case 0:
                var i = ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex();
                i = this.ddi[i].Id;
                i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(i);
                i = void 0 !== i && i?.bFilterSortVisible;
                i || t.ShowTextNew("Text_ItemRecycleChooseTip_text");
                t.SetUIActive(!i);
                this.adi.SetUiActive(i);
                this.SetDestroyAllSelectedState(i);
                this.WGe.SetUiActive(!1);
                break;
            case 1:
                t.SetUIActive(!0);
                t.ShowTextNew("Text_ItemRecycleLimited_text");
                this.WGe.SetUiActive(!1);
                this.adi.SetUiActive(!1);
                this.SetDestroyAllSelectedState(!1);
                break;
            case 2:
                t.SetUIActive(!1);
                this.WGe.SetUiActive(!0);
                this.adi.SetUiActive(!1);
                this.SetDestroyAllSelectedState(!1)
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Inventory", 38, "切换摧毁模式表现", ["Mode";
this.zdi.toString()])
    }
    xCi(e, t)
    {
        var i = !e.IsItemCanDestroy();
        if (i) this.SetDestroyViewMode(t ? 0 : 1);
        else switch (e.GetItemDataType())
        {
            case 0:
                this.SetDestroyViewMode(t ? 0 : 2), t || this.qCi(e);
                break;
            case 2:
            case 3:
                this.SetDestroyViewMode(0)
        }
    }
    Xdi(e, t)
    {
        if (t)
            if (this.tCi() && e) ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("ItemDestroyCountLimit");
            else if (t.IsItemCanDestroy())
        {
            var i = this.cdi.indexOf(t);
            if (!(i < 0))
            {
                for (const s of Array.from(this.Zdi.values()))
                    if (s.IsEqual(t, !0))
                    {
                        this.Zdi.delete(s);
                        break
                    } e ? (this.Zdi.add(t); t.SetSelectNum(1)) : t.SetSelectNum(0);
                t.SetSelectOn(e);
                this.JPt.RefreshGridProxy(i);
                this.GCi(e, t)
            }
        }
        else 1 !== this.zdi && this.SetDestroyViewMode(1)
    }
    GCi(e, t)
    {
        switch (this.bCi(); this.zdi)
        {
            case 0:
                e && this.xCi(t, !1);
                break;
            case 2:
                e ? this.qCi(this.Kci) : this.SetDestroyViewMode(0)
        }
    }
    SetDestroyAllSelectedState(e, t)
    {
        var i = this.GetExtendToggle(18);
        void 0 !== e && i.RootUIComp.SetUIActive(e), void 0 !== t && i.SetToggleState(t ? 1 : 0, !1)
    }
    bCi()
    {
        var e = this.Zdi.size;
        t = this.GetText(17);
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, "Text_ItemRecycleChosenTotal_text", e.toString(), ItemViewDefine_1.MAX_DESTROY_MODE_COUNT.toString())
    }
    BCi()
    {
        var e = this.GetButton(13);
        t = 1 === this.gdi;
        i = 0 <= this.JPt.NCi;
        e.RootUIComp.SetUIActive(!t && i && !ModelManager_1.ModelManager.RecallQuestModel.IsInRecallInstance())
    }
    qCi(e)
    {
        e && (e = {
            MaxNumber: e.GetCount(),
            GetExchangeTableText: this.KGe,
            ValueChangeFunction: this.QGe
        }; this.WGe.Init(e))
    }
    Tud()
    {
        if (this.OpenParam)
            if ("number" != typeof this.OpenParam) Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 88, "跳转参数类型错误");
            else
            {
                var e = this.OpenParam;
                t = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(e);
                if (t)
                {
                    const i = t.GetMainType();
                    t = this.ddi.findIndex(e => e.Id === i); -
                    1 !== t ? ModelManager_1.ModelManager.InventoryModel.SetSelectedTypeIndex(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Inventory", 88, "要定位的物品找不到对应页签", ["uniqueId", e], ["mainType", i])
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Inventory", 88, "要定位的背包物品不存在", ["uniqueId", e])
            }
    }
    Eud(e)
    {
        if (this.OpenParam)
            if ("number" != typeof this.OpenParam) Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 88, "跳转参数类型错误");
            else
            {
                const t = this.OpenParam;
                e = e.findIndex(e => e.GetUniqueId() === t); -
                1 !== e ? this.bud(e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Inventory", 88, "要定位的物品找不到对应格子", ["uniqueId", t]);
                this.OpenParam = void 0
            }
    }
    bud(e)
    {
        var t = ModelManager_1.ModelManager.InventoryModel.GetSelectedTypeIndex();
        this.Cdi[t] = e
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        return "Filter" === e[0] && (e = this.adi.GetFilterToggleItem()) ? [e, e] : void 0
    }
}
exports.InventoryView = InventoryView;
//# sourceMappingURL=InventoryView.js.map
