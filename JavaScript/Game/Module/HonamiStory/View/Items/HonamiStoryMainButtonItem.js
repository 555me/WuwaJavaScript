"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryMainButtonItem = void 0;
const UE = require("ue"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class HonamiStoryMainButtonItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.awi = 0, this.rMt = void 0, this.zDg = void 0, this.MAm = void 0, this.aJd =
            void 0, this.SpecialParamName = void 0, this.SpecialSequenceName = void 0, this.SPe = void 0, this
            .eje = () => {
                this.rMt && this.rMt()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.eje]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    SetConfigData(t) {
        t.FunctionId && (this.awi = t.FunctionId), t.SetTextCallback && (this.MAm = t.SetTextCallback), t
            .ShowRedDot && (this.aJd = t.ShowRedDot), t.ShowCallback && (this.zDg = t.ShowCallback), t
            .SpecialParamName && (this.SpecialParamName = t.SpecialParamName), t.SpecialSequenceName && (this
                .SpecialSequenceName = t.SpecialSequenceName)
    }
    SetClickCallback(t) {
        this.rMt = t
    }
    CheckIsSpecialSet() {
        return (this.aJd && this.aJd() && void 0 !== this.SpecialSequenceName) ?? !1
    }
    SetButtonState() {
        var t = ModelManager_1.ModelManager.FunctionModel.IsOpen(this.awi),
            e = !this.zDg || this.zDg();
        t && e ? (this.SetUiActive(!0), (t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.HonamiStoryMainButtonUnlockSet) ?? new Set)
            .has(this.awi) || (this.SPe.PlaySequencePurely("Start"), t.add(this.awi), LocalStorage_1
                .LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .HonamiStoryMainButtonUnlockSet, t))) : this.SetUiActive(!1)
    }
    SetText() {
        this.MAm ? this.MAm(this.GetText(1)) : this.GetText(1)
            .SetText("")
    }
    SetRedDot() {
        this.aJd ? this.GetItem(2)
            .SetUIActive(this.aJd()) : this.GetItem(2)
            .SetUIActive(!1)
    }
    Clear() {
        this.rMt = void 0, this.MAm = void 0, this.aJd = void 0, this.zDg = void 0, this.SpecialParamName =
            void 0, this.SpecialSequenceName = void 0
    }
}
exports.HonamiStoryMainButtonItem = HonamiStoryMainButtonItem;
//# sourceMappingURL=HonamiStoryMainButtonItem.js.map
