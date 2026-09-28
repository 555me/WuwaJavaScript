"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkipTaskAdventureGuideNew = void 0;
const GuideDataById_1 = require("../../../../Core/Define/ConfigQuery/GuideDataById");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
GuideView_1 = require("../../AdventureGuide/Views/GuideView");
SkipTask_1 = require("./SkipTask");
class SkipTaskAdventureGuideNew extends SkipTask_1.SkipTask
{
    OnRun(e, r, i)
    {
        var a;
        e = Number(e);
        r = Number(r);
        i = Number(i);
        e = GuideDataById_1.configGuideDataById.GetConfig(e).ChildViewName;
        UiManager_1.UiManager.IsViewShow("AdventureGuideView") && ModelManager_1.ModelManager.AdventureGuideModel.CurrentGuideTabName === e ? (ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("IsInView"); this.Finish()) : "NewSoundAreaView" !== e || ModelManager_1.ModelManager.AdventureGuideModel.CheckTargetDungeonTypeCanShow(r) ? ((a = new GuideView_1.AdventureGuideViewOpenData).OpenTabViewName = e; a.OpenParam = r; a.JumpToGridId = i, ControllerHolder_1.ControllerHolder.AdventureGuideController.OpenGuideViewWithOpenData(a, (e, r) =>
        {
            this.Finish()
        }), UiManager_1.UiManager.IsViewShow("AdventureGuideView") && this.Finish()) : ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("NotOpen")
    }
}
exports.SkipTaskAdventureGuideNew = SkipTaskAdventureGuideNew;
//# sourceMappingURL=SkipTaskAdventureGuideNew.js.map
