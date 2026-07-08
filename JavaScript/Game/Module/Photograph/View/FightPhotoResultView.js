"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoResultView = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
LguiUtil_1 = require("../../Util/LguiUtil");
class FightPhotoResultView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.CEd = () =>
        {
            ControllerHolder_1.ControllerHolder.PhotographController.CloseFightPhotographMode()
        };
        this.pEd = () =>
        {
            this.CloseMe()
        };
        this.vEd = () =>
        {
            ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController.LeaveInstanceDungeon()
        };
        this.gmv = () =>
        {
            var e, t;
            i = ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController.GetActivityData();
            i && (e = i.GetCurrentLevelData()) && (t = (t = i.GetNextLevelData(e.LevelId))?.IsUnLock ? t : e; i.SetCurrentLevelId(t.LevelId), UiManager_1.UiManager.OpenView("FightPhotoMainView", i))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UITexture], [4, UE.UITexture], [5, UE.UIText], [6, UE.UITexture], [7, UE.UITexture], [8, UE.UITexture], [9, UE.UITexture], [10, UE.UIText], [11, UE.UIButtonComponent], [12, UE.UIButtonComponent], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIButtonComponent], [16, UE.UIText]];
        this.BtnBindInfo = [[0;
this.CEd], [11;
this.pEd], [12;
this.vEd], [15;
this.gmv]]
    }
    OnStart()
    {
        var t = ControllerHolder_1.ControllerHolder.PhotographController.GetSavedFightPhotos();
        for (let e = 0; e < t.length; e++)
        {
            var i = t[e];
            r = this.GetTexture(6 + e);
            r = (this.UPd(r, i); this.GetTexture(2 + e));
            this.UPd(r, i)
        }
        var e = ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController.GetActivityData();
        o = e.GetCurrentLevelData();
        l = (this.SetTextureByPath(o.NpcHeadIcon; this.GetTexture(9)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), o.NpcDialogue), MultiTextLang_1.configMultiTextLang.GetLocalTextNew(o.Name));
        s = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(o.IsDifficulty ? "FightPhotoDifficulty" : "FightPhotoEasy");
        l = (this.GetText(5)?.SetText(l + "-" + s); e.GetNextLevelData(o.LevelId));
        s = l?.IsUnLock ?? !1;
        this.GetButton(15)?.RootUIComp.SetUIActive(s), s && (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(l.LevelSimpleName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(16), "FightPhoto_Nextlevel_Buttun", e))
    }
    UPd(e, t)
    {
        e.SetTexture(t);
        var i = t.Blueprint_GetSizeX();
        t = t.Blueprint_GetSizeY();
        r = e.GetWidth();
        o = e.GetHeight();
        l = i / t;
        s = r / o;
        let n = new UE.Vector4(0, 0, 1, 1);
        n = s < l ? (l = (i - (s = r / (o / t))) / 2 / i; s = s / i, new UE.Vector4(l, 0, s, 1)) : (s = (t - (l = o / (r / i))) / 2 / t; o = l / t, new UE.Vector4(0, s, 1, o));
        e.SetUVRect(n)
    }
    OnBeforeDestroy()
    {
        ControllerHolder_1.ControllerHolder.PhotographController.ClearAllSavedFightPhotos()
    }
    OnAfterPlayStartSequence()
    {
        ModelManager_1.ModelManager.UiNavigationModel?.RepeatMove()
    }
}
exports.FightPhotoResultView = FightPhotoResultView;
//# sourceMappingURL=FightPhotoResultView.js.map
