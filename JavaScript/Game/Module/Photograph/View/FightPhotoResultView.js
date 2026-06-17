"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoResultView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class FightPhotoResultView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.UD0 = void 0, this.CEd = () => {
            ControllerHolder_1.ControllerHolder.PhotographController.CloseFightPhotographMode()
        }, this.pEd = () => {
            this.CloseMe()
        }, this.vEd = () => {
            ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController.LeaveInstanceDungeon()
        }, this.DD0 = () => {
            var t;
            this.UD0 && (t = this.UD0.LevelId, this.CloseMe(), ActivityControllerHolder_1
                .ActivityControllerHolder.FightPhotoController.EnterNextLevel(t))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UITexture],
            [7, UE.UITexture],
            [8, UE.UITexture],
            [9, UE.UITexture],
            [10, UE.UIText],
            [11, UE.UIButtonComponent],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.CEd],
            [11, this.pEd],
            [12, this.vEd],
            [15, this.DD0]
        ]
    }
    OnStart() {
        var e = ControllerHolder_1.ControllerHolder.PhotographController.GetSavedFightPhotos();
        for (let t = 0; t < e.length; t++) {
            var i = e[t],
                r = this.GetTexture(6 + t),
                r = (this.UPd(r, i), this.GetTexture(2 + t));
            this.UPd(r, i)
        }
        var t = ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController.GetActivityData()
            .GetCurrentLevelData(),
            o = (this.SetTextureByPath(t.NpcHeadIcon, this.GetTexture(9)), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(10), t.NpcDialogue), MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t
                .Name)),
            l = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.IsDifficulty ? "FightPhotoDifficulty" :
                "FightPhotoEasy");
        this.GetText(5)
            ?.SetText(o + "-" + l), this.xD0(t)
    }
    xD0(t) {
        t = ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController.GetActivityData()
            .GetNextLevelData(t.LevelId);
        this.UD0 = t && t.IsUnLock ? t : void 0, this.GetButton(15)
            ?.RootUIComp.SetUIActive(!!this.UD0)
    }
    UPd(t, e) {
        t.SetTexture(e);
        var i = e.Blueprint_GetSizeX(),
            e = e.Blueprint_GetSizeY(),
            r = t.GetWidth(),
            o = t.GetHeight(),
            l = i / e,
            s = r / o;
        let h = new UE.Vector4(0, 0, 1, 1);
        h = s < l ? (l = (i - (s = r / (o / e))) / 2 / i, s = s / i, new UE.Vector4(l, 0, s, 1)) : (s = (e - (
            l = o / (r / i))) / 2 / e, o = l / e, new UE.Vector4(0, s, 1, o)), t.SetUVRect(h)
    }
    OnBeforeDestroy() {
        ControllerHolder_1.ControllerHolder.PhotographController.ClearAllSavedFightPhotos()
    }
    OnAfterPlayStartSequence() {
        ModelManager_1.ModelManager.UiNavigationModel?.RepeatMove()
    }
}
exports.FightPhotoResultView = FightPhotoResultView;
//# sourceMappingURL=FightPhotoResultView.js.map
