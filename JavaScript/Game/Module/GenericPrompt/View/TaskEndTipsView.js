"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TaskEndTipsView = exports.TaskEndTipsViewData = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
UiViewData_1 = require("../../../Ui/Define/UiViewData");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericPromptFloatTipsBase_1 = require("./GenericPromptFloatTipsBase");
taskEndIconSp = {
    Branch: "SP_IconMap_Task_02_3_UI",
    Role: "SP_IconMap_Task_03_3_UI",
    Guide: "SP_IconMap_Task_11_3_UI",
    POI: "SP_IconMap_Task_10_4_UI",
    Activity: "SP_IconMap_Task_14_3_UI",
    Daily: "SP_IconMap_Task_06_UI",
    Tale: "SP_IconMap_Task_18_3_UI"
};
class TaskEndTipsViewData extends UiViewData_1.UiViewData
{
    constructor()
    {
        super(...arguments);
        this.QuestType = "Branch";
        this.TipTextKey = "";
        this.Duration = void 0
    }
}
exports.TaskEndTipsViewData = TaskEndTipsViewData;
class TaskEndTipsView extends GenericPromptFloatTipsBase_1.GenericPromptFloatTipsBase
{
    constructor()
    {
        super(...arguments);
        this.TLp = void 0
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([2, UE.UISprite])
    }
    OnBeforeCreate()
    {
        var e = this.OpenParam;
        i = {
            TypeId: 12,
            Duration: (this.TLp = e).Duration
        };
        this.OpenParam = i, super.OnBeforeCreate();
        this.OpenParam = e
    }
    async OnBeforeStartAsync()
    {
        var e;
        i = this.TLp;
        i && (i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(taskEndIconSp[i.QuestType]); e = this.GetSprite(2), i && e ? (e.SetUIActive(!0), await this.SetSpriteAsync(i, e, !1)) : e?.SetUIActive(!1))
    }
    SetMainText()
    {
        var e = this.TLp;
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.MainText, e.TipTextKey)
    }
    SetExtraText()
    {
        this.ExtraText?.SetUIActive(!1)
    }
}
exports.TaskEndTipsView = TaskEndTipsView;
//# sourceMappingURL=TaskEndTipsView.js.map
