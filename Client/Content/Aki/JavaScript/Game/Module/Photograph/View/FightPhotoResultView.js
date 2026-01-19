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
        super(...arguments), this.CEd = () => {
            ControllerHolder_1.ControllerHolder.PhotographController.CloseFightPhotographMode()
        }, this.pEd = () => {
            this.CloseMe()
        }, this.vEd = () => {
            ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController.LeaveInstanceDungeon()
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
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.CEd],
            [11, this.pEd],
            [12, this.vEd]
        ]
    }
    OnStart() {
        var t = ControllerHolder_1.ControllerHolder.PhotographController.GetSavedFightPhotos();
        for (let e = 0; e < t.length; e++) {
            var i = t[e],
                r = this.GetTexture(6 + e),
                r = (this.UPd(r, i), this.GetTexture(2 + e));
            this.UPd(r, i)
        }
        var e = ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController.GetActivityData().GetCurrentLevelData(),
            o = (this.SetTextureByPath(e.NpcHeadIcon, this.GetTexture(9)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), e.NpcDialogue), MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.Name)),
            e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.IsDifficulty ? "FightPhotoDifficulty" : "FightPhotoEasy");
        this.GetText(5)?.SetText(o + "-" + e)
    }
    UPd(e, t) {
        e.SetTexture(t);
        var i = t.Blueprint_GetSizeX(),
            t = t.Blueprint_GetSizeY(),
            r = e.GetWidth(),
            o = e.GetHeight(),
            l = i / t,
            s = r / o;
        let n = new UE.Vector4(0, 0, 1, 1);
        n = s < l ? (l = (i - (s = r / (o / t))) / 2 / i, s = s / i, new UE.Vector4(l, 0, s, 1)) : (s = (t - (l = o / (r / i))) / 2 / t, o = l / t, new UE.Vector4(0, s, 1, o)), e.SetUVRect(n)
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