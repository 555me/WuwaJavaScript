"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffQuestMarkItem = void 0;
const PublicUtil_1 = require("../../../../Common/PublicUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
SheriffDefine_1 = require("../../../Sheriff/SheriffDefine");
SheriffQuestMarkItemView_1 = require("../MarkItemView/SheriffQuestMarkItemView");
ConfigMarkItem_1 = require("./ConfigMarkItem");
class SheriffQuestMarkItem extends ConfigMarkItem_1.ConfigMarkItem
{
    constructor(e, r, t, i, a; n = 1)
    {
        super(e, r, t, i, a, n);
        this.InnerView = void 0;
        this.QuestId = 0;
        this.dI0 = 1;
        e = ConfigManager_1.ConfigManager.SheriffConfig?.GetQuestConfigByMarkId(this.MarkId);
        e && (this.QuestId = e.QuestId; this.dI0 = e.QuestType)
    }
    get IsInShowRange()
    {
        var e = this.GetCurrentMapShowScale();
        return this.CheckInShowRange(e)
    }
    OnInitialize()
    {
        super.OnInitialize();
        this.yn_()
    }
    yn_()
    {
        var e = ConfigManager_1.ConfigManager.SheriffConfig?.GetQuestConfigByMarkId(this.MarkId);
        e && void 0 !== (e = ModelManager_1.ModelManager.QuestNewModel?.GetQuestState(e.QuestId)) && (this.MarkItemEntity.GamePlay.GamePlayState = 3 === e ? 2 : 1)
    }
    GetMarkItemViewType()
    {
        return 34
    }
    CreateView()
    {
        return new SheriffQuestMarkItemView_1.SheriffQuestMarkItemView(this)
    }
    get IconPath()
    {
        var e = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(this.QuestId);
        return this.mI0(this.dI0, e)
    }
    set IconPath(e)
    {}
    mI0(e, r)
    {
        e = SheriffDefine_1.sheriffQuestMarkIconRecord[e][r];
        return ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(e) ?? ""
    }
    CheckCanShowView()
    {
        return ModelManager_1.ModelManager.MapModel.IsExtraUiMarkType(this.MapType; this.MarkType)
    }
    GetTitleText()
    {
        return PublicUtil_1.PublicUtil.GetConfigTextByKey(ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(this.QuestId).TidName)
    }
}
exports.SheriffQuestMarkItem = SheriffQuestMarkItem;
//# sourceMappingURL=SheriffQuestMarkItem.js.map
