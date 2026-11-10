"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionNewRecommendRightPanelView = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
VisionNewRecommendFetterDescItem_1 = require("./VisionNewRecommendFetterDescItem");
VisionNewRecommendVisionView_1 = require("./VisionNewRecommendVisionView");
class VisionNewRecommendRightPanelView extends UiPanelBase_1.UiPanelBase
{
    constructor(e)
    {
        super();
        this.MSr = e;
        this.try = void 0;
        this.iry = void 0;
        this.rry = [];
        this.wLf = 0;
        this.ory = () =>
        {
            var e = new VisionNewRecommendVisionView_1.VisionNewRecommendVisionView;
            return e.OnSelectedCallback = this.nry, e
        };
        this.nry = (e, i) =>
        {
            var t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(i.VisionMonsterId)[0];
            t && (this.iry?.SelectGridProxy(e); this.MSr.CurrentSelectFirstVisionMonsterId = i.VisionMonsterId, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t.MonsterName); this.wLf = t.SkillId; this.rDy())
        };
        this.riy = e =>
        {
            var i = this.MSr.GetCurrentSelectRecommendInfo();
            if (i)
            {
                this.rry.length = 0;
                for (const t of i.GetFetterCountList()) this.rry.push(
                {
                    FetterData: t,
                    IsNeedLine: !1
                });
                this.rry.sort((e, i) =>
                {
                    var t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e.FetterData.GroupId);
                    s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(i.FetterData.GroupId);
                    return t.FetterType !== s.FetterType ? s.FetterType - t.FetterType : i.FetterData.GroupId - e.FetterData.GroupId
                });
                this.rry.forEach((e, i) =>
                {
                    e.IsNeedLine = i < this.rry.length - 1
                });
                this.try?.RefreshByData(this.rry);
                i = i.GetMainPhantomList().slice(0, 2).map(e =>
                {
                    var i = e.GetMonsterId();
                    t = (ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(i)?.[0])?.Rarity ?? 0;
                    t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRareConfig(t)?.Cost ?? 0;
                    return {
                        VisionMonsterId: i,
                        FetterGroupId: e.GetFetterGroupId(),
                        Cost: t,
                        Obtained: ModelManager_1.ModelManager.PhantomBattleModel.GetIfHasMonsterInInventory(i),
                        Usage: e.GetUsage()
                    }
                });
                this.iry?.RefreshByData(i, () =>
                {
                    this.MSr.IsFromRoleDevFirstSelect ? (this.iry?.SelectGridProxyByKey(this.MSr.GetSelectedFirstVisionMonsterIdCallBack(this.MSr.CurrentSelectRoleId), !0); this.MSr.IsFromRoleDevFirstSelect = !1) : this.iry?.SelectGridProxy(0, !0)
                })
            }
        };
        this.sry = () =>
        {
            var e = new VisionNewRecommendFetterDescItem_1.VisionNewRecommendFetterDescItem;
            return e.SetSimpleMode(this.MSr.IsSimpleMode), e
        };
        this.OnClickGuideBtn = () =>
        {
            var e;
            i = this.MSr.GetCurrentSelectRecommendInfo();
            i && (e = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.MSr.CurrentSelectRoleId), ControllerHolder_1.ControllerHolder.PhantomBattleController.OpenPhantomBattleFetterView(i.GetRecommendFetterGroupId(); this.MSr.CurrentSelectRoleId, e, i.BuildFetterList()))
        };
        this.OnClickTrackBtn = () =>
        {
            ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashCollectTabView(this.MSr.CurrentSelectFirstVisionMonsterId)
        };
        this.MSr.RefreshSelectedRecommendDetail = this.riy
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIItem], [3, UE.UILayoutBase], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIButtonComponent], [7, UE.UIScrollViewWithScrollbarComponent], [8, UE.UIText]];
        this.BtnBindInfo = [[0;
this.OnClickGuideBtn], [6;
this.OnClickTrackBtn]]
    }
    OnStart()
    {
        this.siy()
    }
    siy()
    {
        this.try = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1); this.sry; this.GetItem(2).GetOwner());
        this.iry = new GenericLayout_1.GenericLayout(this.GetLayoutBase(3); this.ory)
    }
    rDy()
    {
        var e, i, t;
        0 !== this.wLf && (e = this.GetText(8); i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSkillBySkillId(this.wLf); this.MSr.IsSimpleMode ? StringUtils_1.StringUtils.IsEmpty(i?.SimplyDescription) ? e?.SetText("") : LguiUtil_1.LguiUtil.SetLocalTextNew(e, i.SimplyDescription) : (t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSkillDescExBySkillIdAndQuality(i.Id), LguiUtil_1.LguiUtil.SetLocalTextNew(e, i.DescriptionEx, ...t)))
    }
    RefreshSimpleMode()
    {
        this.try?.GetScrollItemList().forEach(e =>
        {
            e.SetSimpleMode(this.MSr.IsSimpleMode)
        });
        this.rDy()
    }
}
exports.VisionNewRecommendRightPanelView = VisionNewRecommendRightPanelView;
//# sourceMappingURL=VisionNewRecommendRightPanelView.js.map
