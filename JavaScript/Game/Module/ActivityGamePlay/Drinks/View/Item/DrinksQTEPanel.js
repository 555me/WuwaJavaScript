"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksQTEPanel = void 0;
const UE = require("ue"),
    Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    DrinksQTEItem_1 = require("./DrinksQTEItem"),
    QTE_POINTER_RANGE_MIN = -45,
    QTE_POINTER_RANGE_MAX = 45;
class DrinksQTEPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.MaxTime = 9, this.CurTime = 0, this.Speed = 0, this.CurRot = Rotator_1.Rotator
            .Create(0, QTE_POINTER_RANGE_MAX, 0), this.Button = void 0, this.QTEList = [], this
            .ThreePartList = [], this.ThreePart1 = void 0, this.ThreePart2 = void 0, this.ThreePart3 = void 0,
            this.TwoPartList = [], this.TwoPart1 = void 0, this.TwoPart2 = void 0, this.IsFront = !0, this.RXf =
            () => {
                this.Button?.SetSelfActive(!1), this.UpdateSectionItem(), ModelManager_1.ModelManager
                    .DrinksModel.GetProxy()
                    .SetNeedTick(!1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.Button = new DrinksQTEItem_1.DrinksQTEButton, this.Button.OnClickedCb = this.RXf, t.push(this
                .Button.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner())), this.ThreePart1 = new DrinksQTEItem_1.DrinksQTESectionItem, t.push(this
                .ThreePart1.CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner())), this.ThreePart2 = new DrinksQTEItem_1.DrinksQTESectionItem, t.push(this
                .ThreePart2.CreateThenShowByActorAsync(this.GetItem(2)
                    .GetOwner())), this.ThreePart3 = new DrinksQTEItem_1.DrinksQTESectionItem, t.push(this
                .ThreePart3.CreateThenShowByActorAsync(this.GetItem(3)
                    .GetOwner())), this.ThreePartList = [this.ThreePart1, this.ThreePart2, this.ThreePart3],
            this.TwoPart1 = new DrinksQTEItem_1.DrinksQTESectionItem, t.push(this.TwoPart1
                .CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner())), this.TwoPart2 = new DrinksQTEItem_1.DrinksQTESectionItem, t.push(this
                .TwoPart2.CreateThenShowByActorAsync(this.GetItem(5)
                    .GetOwner())), this.TwoPartList = [this.TwoPart1, this.TwoPart2], await Promise.all(t)
    }
    OnStart() {
        this.MaxTime = ConfigManager_1.ConfigManager.DrinksConfig.GetQTETimeLimit(), this.Speed =
            ConfigManager_1.ConfigManager.DrinksConfig.GetQTESpeed(), this.GetItem(6)
            ?.SetUIRelativeRotation(this.CurRot.ToUeRotator())
    }
    StartQTE() {
        this.IsFront = !0;
        var t = ModelManager_1.ModelManager.DrinksModel.GetProxy(),
            t = (t.HideClose(), t.SetNeedTick(!0), this.CurRot.Yaw = QTE_POINTER_RANGE_MAX, this.GetItem(6)
                ?.SetUIRelativeRotation(this.CurRot.ToUeRotator()), this.CurTime = 0, this.Button
                ?.SetSelfActive(!0), ModelManager_1.ModelManager.DrinksModel),
            i = t.GetCurStep(),
            s = t.GetCurrentPlayData(),
            i = 0 === i ? s.DrinkBase[0] : s.DrinkBase[1],
            s = t.GetDrinksByBaseId(i);
        this.QTEList = s.GetAllBaseId(), this.InitSectionItem(), this.RootItem?.SetUIActive(!0), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "MakeDrinkQTEShow")
    }
    InitSectionItem() {
        this.ThreePart1.SetUiActive(3 === this.QTEList.length), this.ThreePart2.SetUiActive(3 === this.QTEList
            .length), this.ThreePart3.SetUiActive(3 === this.QTEList.length), this.TwoPart1.SetUiActive(
            2 === this.QTEList.length), this.TwoPart2.SetUiActive(2 === this.QTEList.length);
        for (let t = 0; t < this.QTEList.length; t++)(3 === this.QTEList.length ? this.ThreePartList : this
            .TwoPartList)[t].ApplyDrinkData(this.QTEList[t])
    }
    UpdateSectionItem() {
        var i = this.GetEndSection();
        for (let t = 0; t < this.QTEList.length; t++)(3 === this.QTEList.length ? this.ThreePartList : this
            .TwoPartList)[t].SetIsSelected(t === i)
    }
    OnProcessEnd() {
        var t = this.GetEndSection();
        ModelManager_1.ModelManager.DrinksModel?.OnDrinkBaseQTEEnd(this.QTEList[t])
    }
    GetEndSection() {
        var t = this.CurRot.Yaw + 45,
            i = (QTE_POINTER_RANGE_MAX - QTE_POINTER_RANGE_MIN) / this.QTEList.length,
            t = Math.max(1, Math.ceil(t / i));
        return this.QTEList.length - t
    }
    OnTick(t) {
        this.CurTime += t;
        t = (QTE_POINTER_RANGE_MAX - QTE_POINTER_RANGE_MIN) / this.Speed * t;
        let i = this.CurRot.Yaw + t * (this.IsFront ? -1 : 1);
        this.IsFront && i <= QTE_POINTER_RANGE_MIN ? (i = QTE_POINTER_RANGE_MIN, this.IsFront = !1) : !this
            .IsFront && i >= QTE_POINTER_RANGE_MAX && (i = QTE_POINTER_RANGE_MAX, this.IsFront = !0), this
            .CurRot.Yaw = i, this.GetItem(6)
            ?.SetUIRelativeRotation(this.CurRot.ToUeRotator()), this.Button.OnTick(1 - this.CurTime / this
                .MaxTime), this.CurTime >= this.MaxTime && this.Button?.OnClickedBtn()
    }
    OnFadeSequenceEnd() {
        this.OnProcessEnd(), this.RootItem?.SetUIActive(!1)
    }
}
exports.DrinksQTEPanel = DrinksQTEPanel;
//# sourceMappingURL=DrinksQTEPanel.js.map
