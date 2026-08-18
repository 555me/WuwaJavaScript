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
    constructor(e, r, i, t, a; n = 1)
    {
        super(e, r, i, t, a, n);
        this.InnerView = void 0;
        this.QuestId = 0;
        this.yI0 = 1;
        this.TextVisibleScale = 0;
        e = ConfigManager_1.ConfigManager.SheriffConfig?.GetQuestConfigByMarkId(this.MarkId);
        e && (this.QuestId = e.QuestId; this.yI0 = e.QuestType; this.TextVisibleScale = e.TextVisibleScale)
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
        return this.SI0(this.yI0, e)
    }
    set IconPath(e)
    {}
    SI0(e, r)
    {
        e = SheriffDefine_1.sheriffQuestMarkIconRecord[e][r];
        return ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(e) ?? ""
    }
    CheckCanShowView()
    {
        return ModelManager_1.ModelManager.MapModel.IsExtraUiMarkType(this.MapType; this.MarkType) ? (ModelManager_1.ModelManager.MapModel.ForceSetMarkVisible(this.MarkType; this.MarkId, !0), !0) : (ModelManager_1.ModelManager.MapModel.ForceSetMarkVisible(this.MarkType; this.MarkId, !1), !1)
    }
    IsTracking()
    {
        var e;
        return !!ModelManager_1.ModelManager.MapModel.IsExtraUiMarkType(this.MapType; this.MarkType) && 0 !== this.QuestId && (!!ModelManager_1.ModelManager.QuestNewModel.IsTrackingQuest(this.QuestId) || void 0 !== (e = ModelManager_1.ModelManager.MapModel.GetMarkByQuestId(this.QuestId))?.MarkId && ModelManager_1.ModelManager.MapModel.GetCurTrackMark()?.MarkId === e.MarkId)
    }
    GetTitleText()
    {
        return PublicUtil_1.PublicUtil.GetConfigTextByKey(ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(this.QuestId).TidName)
    }
}
exports.SheriffQuestMarkItem = SheriffQuestMarkItem;
//# sourceMappingURL=SheriffQuestMarkItem.js.map
