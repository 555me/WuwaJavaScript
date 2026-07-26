"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionNewRecommendRightPanelView = void 0;
const UE = require("ue");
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
        this.r6v = void 0;
        this.o6v = void 0;
        this.n6v = [];
        this.s6v = () =>
        {
            var e = new VisionNewRecommendVisionView_1.VisionNewRecommendVisionView;
            return e.OnSelectedCallback = this.a6v, e
        };
        this.a6v = (e, i) =>
        {
            var t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(i.VisionMonsterId)[0];
            t && (this.o6v?.SelectGridProxy(e); this.MSr.CurrentSelectFirstVisionMonsterId = i.VisionMonsterId, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t.MonsterName); e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSkillBySkillId(t.SkillId)) && (i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSkillDescStringBySkillIdAndQuality(e.Id); this.GetText(8)?.SetText(i))
        };
        this.n5v = e =>
        {
            var i = this.MSr.GetCurrentSelectRecommendInfo();
            if (i)
            {
                this.n6v.length = 0;
                var t = i.GetFetterCountList();
                for (let e = 0; e < t.length; e++)
                {
                    var r = t[e];
                    this.n6v.push(
                    {
                        FetterData: r,
                        IsNeedLine: e < t.length - 1
                    })
                }
                this.n6v.sort((e, i) =>
                {
                    e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e.FetterData.GroupId);
                    i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(i.FetterData.GroupId);
                    return e.FetterType !== i.FetterType ? e.FetterType - i.FetterType : e.SortId - i.SortId
                });
                this.r6v?.RefreshByData(this.n6v);
                const s = 0 === i.GetUsage();
                let e = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleMainPhantomRecommendInfo(this.MSr.CurrentSelectRoleId)?.GetMainPhantomInfo() ?? [];
                const n = (e = (e = s ? e : e.filter(e => 1e3 <= e.GetUsage())).slice(0, 2)).map(e =>
                {
                    var i = e.GetMonsterId();
                    t = (ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(i)?.[0])?.Rarity ?? 0;
                    t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRareConfig(t)?.Cost ?? 0;
                    return {
                        VisionMonsterId: i,
                        FetterGroupId: e.GetFetterGroupId(),
                        Cost: t,
                        Obtained: ModelManager_1.ModelManager.PhantomBattleModel.GetIfHasMonsterInInventory(i),
                        Usage: s ? 0 : e.GetUsage()
                    }
                });
                this.o6v?.RefreshByData(n, () =>
                {
                    if (this.MSr.IsFromRoleDevFirstSelect) this.o6v?.SelectGridProxyByKey(this.MSr.GetSelectedFirstVisionMonsterIdCallBack(this.MSr.CurrentSelectRoleId), !0);
                    this.MSr.IsFromRoleDevFirstSelect = !1;
                    else
                    {
                        let e = 0;
                        var i;
                        this.MSr.CurrentSelectFirstVisionMonsterId && 0 <= (i = n.findIndex(e => e.VisionMonsterId === this.MSr.CurrentSelectFirstVisionMonsterId)) && (e = i);
                        this.o6v?.SelectGridProxy(e, !0)
                    }
                })
            }
        };
        this.h6v = () =>
        {
            var e = new VisionNewRecommendFetterDescItem_1.VisionNewRecommendFetterDescItem;
            return e.SetSimpleMode(this.MSr.IsSimpleMode), e
        };
        this.OnClickGuideBtn = () =>
        {
            var e;
            i = this.MSr.GetCurrentSelectRecommendInfo();
            i && (e = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.MSr.CurrentSelectRoleId); i = i.GetRecommendFetterGroupId(), ControllerHolder_1.ControllerHolder.PhantomBattleController.OpenPhantomBattleFetterView(i; this.MSr.CurrentSelectRoleId, e))
        };
        this.OnClickTrackBtn = () =>
        {
            ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashCollectTabView(this.MSr.CurrentSelectFirstVisionMonsterId)
        };
        this.MSr.RefreshSelectedRecommendDetail = this.n5v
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
        this.h5v()
    }
    h5v()
    {
        this.r6v = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1); this.h6v; this.GetItem(2).GetOwner());
        this.o6v = new GenericLayout_1.GenericLayout(this.GetLayoutBase(3); this.s6v)
    }
    RefreshSimpleMode()
    {
        this.r6v?.GetScrollItemList().forEach(e =>
        {
            e.SetSimpleMode(this.MSr.IsSimpleMode)
        })
    }
}
exports.VisionNewRecommendRightPanelView = VisionNewRecommendRightPanelView;
//# sourceMappingURL=VisionNewRecommendRightPanelView.js.map
