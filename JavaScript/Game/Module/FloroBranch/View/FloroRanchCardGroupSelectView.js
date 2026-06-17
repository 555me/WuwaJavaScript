"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchCardGroupSelectView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    FloroRanchController_1 = require("../FloroRanchController"),
    FloroRanchDefine_1 = require("../FloroRanchDefine"),
    FloroRanchCardItem_1 = require("./Item/FloroRanchCardItem"),
    FloroRanchCurrencyItem_1 = require("./Item/FloroRanchCurrencyItem");
class FloroRanchCardGroupSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.kau = void 0, this.kRu = [], this.vnv = new Set, this.MOu = void 0, this.IRe =
            void 0, this.xQu = void 0, this.Y5i = () => {
                var e = new FloroRanchCardItem_1.FloroRanchCardItem;
                return e.SetActivityDataType(ModelManager_1.ModelManager.FloroRanchGamePlayModel
                    .GetCurrentActivityData()
                    ?.ActivityDataType ?? 0), e.SetToggleCallBack(this.CardToggleClick), e
            }, this.CardToggleClick = (e, t) => {
                this.vnv.has(e) ? this.vnv.delete(e) : this.vnv.add(e), this.GetButton(3)
                    .SetSelfInteractive(0 < this.vnv.size)
            }, this.L3e = () => {
                const s = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData();
                var e;
                s && ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(339))
                    .FunctionMap.set(2, () => {
                        var e = [...this.vnv].map(e => this.kRu[e]),
                            t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                                .ELocalStoragePlayerKey.FloroRanchCardInGameRedDot) ?? new Set;
                        for (const o of e) t.has(o) || t.add(o);
                        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                            .ELocalStoragePlayerKey.FloroRanchCardInGameRedDot, t);
                        var r = s.Id,
                            i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId;
                        FloroRanchController_1.FloroRanchController
                            .SendFloroRanchPlaySelectCardGroupRequest(r, i, e, e => {
                                this.$Ge()
                            })
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
            }, this.Ucu = e => {
                "ListShow" === e && this.BWu()
            }, this.$Ge = () => {
                this.CloseMe()
            }, this.Ndu = () => {
                ModelManager_1.ModelManager.FloroRanchGamePlayModel.HideRecordView()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.L3e],
            [4, this.$Ge],
            [5, this.Ndu]
        ]
    }
    async OnBeforeStartAsync() {
        this.MOu = new FloroRanchCurrencyItem_1.FloroRanchCurrencyItem;
        var e = this.GetItem(6),
            e = (await this.MOu.CreateThenShowByActorAsync(e.GetOwner()), ModelManager_1.ModelManager
                .FloroRanchGamePlayModel.DiamondData);
        this.MOu.SetCurrencyData(e), this.kRu = this.OpenParam, this.kau = new GenericLayout_1.GenericLayout(
            this.GetHorizontalLayout(0), this.Y5i), this.Qh_()
    }
    OnBeforeShow() {
        this.xQu.SetEnableUiBlur(!0)
    }
    OnBeforeHide() {
        this.xQu.SetEnableUiBlur(!1)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.Ucu)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.Ucu)
    }
    BWu() {
        this.kau.RefreshByDataAsync(this.kRu)
            .then(() => {
                this.kWu(), this.vnv.clear();
                for (let e = 0; e < this.kRu.length; e++) this.vnv.add(e);
                this.GetButton(3)
                    .SetSelfInteractive(0 < this.vnv.size);
                for (const e of this.kau.GetLayoutItemList()) e.SetToggleState(!0)
            })
    }
    kWu() {
        this.IRe && this.uei();
        const t = this.kau.GetLayoutItemList(),
            r = t.length;
        if (0 !== r) {
            let e = 0;
            this.IRe = TimerSystem_1.GameplayTimerSystem.Loop(() => {
                e < r && (t[e].PlayAppearAnim(), e++)
            }, FloroRanchDefine_1.FLORO_RANCH_CARD_ITEM_ANIM_GAP_TIME, r)
        }
    }
    uei() {
        TimerSystem_1.GameplayTimerSystem.Has(this.IRe) && TimerSystem_1.GameplayTimerSystem.Remove(this.IRe),
            this.IRe = void 0
    }
    OnBeforeDestroy() {
        this.uei()
    }
    Qh_() {
        this.xQu = this.RootActor?.GetComponentByClass(UE.TsUiBlur_C.StaticClass()), this.xQu.SetEnableUiBlur(!
            1)
    }
}
exports.FloroRanchCardGroupSelectView = FloroRanchCardGroupSelectView;
//# sourceMappingURL=FloroRanchCardGroupSelectView.js.map
