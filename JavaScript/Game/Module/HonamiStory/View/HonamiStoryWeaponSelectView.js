"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryWeaponSelectView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    ActivityFunctionalTypeA_1 = require(
        "../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    HonamiStoryController_1 = require("../HonamiStoryController"),
    HonamiStoryDefine_1 = require("../HonamiStoryDefine"),
    HonamiStoryUtil_1 = require("../HonamiStoryUtil"),
    HonamiStorySkillDescToggle_1 = require("./Backpack/Item/HonamiStorySkillDescToggle"),
    HonamiStoryWeaponPanelItem_1 = require("./Items/HonamiStoryWeaponPanelItem"),
    HonamiStoryWeaponSuitInfoItem_1 = require("./Items/HonamiStoryWeaponSuitInfoItem"),
    HonamiStoryWeaponTagItem_1 = require("./Items/HonamiStoryWeaponTagItem");
class HonamiStoryWeaponSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.PopupCaption = void 0, this.$Yd = void 0, this.ram = void 0, this.oam = [],
            this.QYd = void 0, this.ESc = void 0, this.XYd = void 0, this.p9t = void 0, this.wVl = void 0, this
            .p4m = void 0, this.YYd = () => {
                var t = new HonamiStoryWeaponPanelItem_1.HonamiStoryWeaponPanelItem;
                return t.BindWeaponToggleClick(this.zYd), t
            }, this.ySc = () => new HonamiStoryWeaponTagItem_1.HonamiStoryWeaponTagItem, this.JYd = () =>
            new HonamiStoryWeaponSuitInfoItem_1.HonamiStoryWeaponSuitInfoItem, this.zYd = t => {
                this.ram !== t && (this.ram?.OnDeselected(), this.ram = t, this.ram.OnSelected(), this.ZYd())
            }, this.p5t = () => {
                var t = ModelManager_1.ModelManager.HonamiStoryModel.CheckSelectWeaponState(this.ram.WeaponId,
                    this.$Yd);
                let e = 0;
                switch (t) {
                    case 1:
                    case 2:
                        e = this.ram.WeaponId;
                        break;
                    case 0:
                        e = 0
                }
                var t = ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponEquipState(e) ?? this.ram
                    ?.GetEquipData();
                t && 0 !== t.GetRoleId() && this.$Yd?.GetRoleId() !== t.GetRoleId() ? ((t =
                            new ConfirmBoxDefine_1.ConfirmBoxDataNew(421))
                        .FunctionMap.set(2, () => {
                            this.Bwf(e, this.$Yd.GetPosition())
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) :
                    this.Bwf(e, this.$Yd.GetPosition())
            }, this.Bwf = (t, e) => {
                HonamiStoryController_1.HonamiStoryController.SendHonamiStoryWeaponDressRequest(t, e, () => {
                    this.ZYd();
                    for (const t of this.oam) t && (t.RefreshItem(), t.RefreshCurSelectLightSprite(this
                        .$Yd))
                })
            }, this._5e = () => {
                this.CloseMe()
            }, this.C4m = t => {
                this.ZYd()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIText],
            [10, UE.UIMultiTemplateLayout],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UIVerticalLayout],
            [14, UE.UIItem],
            [15, UE.UIText],
            [16, UE.UIText],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHonamiStorySkillDescModeChange, this.C4m)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStorySkillDescModeChange, this.C4m)
    }
    async OnBeforeStartAsync() {
        this.Fq(), this.eQt(), this.wVl = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, await this
            .wVl.CreateThenShowByActorAsync(this.GetItem(20)
                .GetOwner());
        var t = [];
        for (const e of ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponTypeList()) t.push(e);
        await this.QYd?.RefreshByDataAsync(t), this.nam(), this.p4m = new HonamiStorySkillDescToggle_1
            .HonamiStorySkillDescToggle, await this.p4m.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())
    }
    OnStart() {
        var t = {
            UiText: this.GetText(8),
            ViewType: 0,
            ReportType: 11
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(t)
    }
    OnBeforeShow() {
        this.GetItem(19)
            ?.SetUIActive(!1), this.ZYd()
    }
    OnBeforeHide() {
        var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .HonamiStoryWeaponUnlockSet) ?? new Set;
        t.clear(), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .HonamiStoryWeaponUnlockSet, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnHonamiStoryBackpackClickWeapon)
    }
    ZYd() {
        if (this.ram) {
            var t = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon(),
                e = ModelManager_1.ModelManager.FunctionModel.IsOpen(10123),
                i = ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponData(this.ram.WeaponId);
            if (void 0 !== i) {
                var o = i.IsUnlock,
                    t = (this.GetItem(18)
                        ?.SetUIActive(o), this.GetItem(17)
                        ?.SetUIActive(o), this.GetItem(3)
                        ?.SetUIActive(o && !t && e), this.wVl.SetActive(!o), i.Config),
                    e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), t.Name), ModelManager_1
                        .ModelManager.HonamiStoryModel.GetSkillDescMode()),
                    n = e ? t.AttributesDescriptionSimple : t.AttributesDescription,
                    e = e ? t.AttributesDescriptionSimpleArgs : t.AttributesDescriptionArgs;
                if (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), n, ...e), this.GetText(16)
                    ?.ShowTextNew(t.GetWayDes), o) {
                    this.ESc?.RefreshByData(t.PluginTags);
                    var r = [];
                    for (const s of t.SuitId) r.push({
                        SuitId: s,
                        EquipData: this.$Yd
                    });
                    this.XYd?.RefreshByData(r)
                } else this.wVl.SetTextByTextId(i.Config.LockDescription);
                this.M3e()
            }
        }
    }
    M3e() {
        switch (ModelManager_1.ModelManager.HonamiStoryModel.CheckSelectWeaponState(this.ram.WeaponId, this
            .$Yd)) {
            case 1:
                this.p9t.SetLocalTextNew("HonamiStory_Equip");
                break;
            case 2:
                this.p9t.SetLocalTextNew("HonamiStory_Change");
                break;
            case 0:
                this.p9t.SetLocalTextNew("HonamiStory_Remove")
        }
    }
    Fq() {
        this.$Yd = this.OpenParam
    }
    eQt() {
        this.QYd = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.YYd, this.GetItem(2)
                .GetOwner(), !0), this.ESc = new GenericLayout_1.GenericLayout(this.GetMultiTemplateLayout(10),
                this.ySc), this.XYd = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(13), this.JYd),
            this.PopupCaption = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(4)), this.PopupCaption
            .SetCloseCallBack(this._5e), this.PopupCaption.SetHelpBtnActive(!0), this.PopupCaption
            .SetHelpCallBack(() => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HonamiStoryDefine_1
                    .HONAMI_HELP_WEAPONSELECT)
            }), this.p9t = new ButtonItem_1.ButtonItem(this.GetItem(3)), this.p9t.SetFunction(this.p5t)
    }
    nam() {
        this.ram && (this.ram.OnDeselected(), this.ram = void 0);
        var t = this.$Yd.GetWeaponId();
        for (const e of this.QYd.GetLayoutItemList())
            for (const i of e.GetWeaponToggleList()) this.oam.push(i), i.RefreshCurSelectLightSprite(this.$Yd),
                i.WeaponId === t && (this.ram = i);
        this.ram || (this.ram = this.oam[0]), this.ram.OnSelected()
    }
}
exports.HonamiStoryWeaponSelectView = HonamiStoryWeaponSelectView;
//# sourceMappingURL=HonamiStoryWeaponSelectView.js.map
