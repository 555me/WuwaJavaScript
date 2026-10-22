"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlLevelDetailView = exports.DangoBrawlLevelDetailViewOpenData = void 0;
const UE = require("ue");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlProgressItemData_1 = require("../../Datas/DangoBrawlProgressItemData");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlRetryCountItem_1 = require("../Common/DangoBrawlRetryCountItem");
DangoBrawlProgressItem_1 = require("../Pause/DangoBrawlProgressItem");
class DangoBrawlLevelDetailViewOpenData
{
    constructor()
    {
        this.LevelId = 0;
        this.RetryCount = 0
    }
}
exports.DangoBrawlLevelDetailViewOpenData = DangoBrawlLevelDetailViewOpenData;
class DangoBrawlLevelDetailView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.yq = 0;
        this._7C = 0;
        this.eeM = () => new DangoBrawlRetryCountItem_1.DangoBrawlRetryCountItem;
        this.teM = () => new DangoBrawlProgressItem_1.DangoBrawlProgressItem;
        this.xli = () =>
        {
            this.CloseMe()
        }
    }
    get oQv()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData.GetOutGameData()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UIHorizontalLayout], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIHorizontalLayout], [7, UE.UIItem], [8, UE.UIText], [9, UE.UIText]];
        this.BtnBindInfo = [[0;
this.xli], [1;
this.xli]]
    }
    OnStart()
    {
        var e;
        "number" == typeof this.OpenParam ? this.yq = this.OpenParam : (e = this.OpenParam; this.yq = e.LevelId; this._7C = e.RetryCount; this.$xi = e.OnCloseCallback);
        this.ieM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6); this.eeM);
        this.reM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3); this.teM);
        this.Og()
    }
    OnBeforeDestroy()
    {
        this.$xi?.()
    }
    Og()
    {
        var e = this.oQv.GetLevelData(this.yq);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), DangoBrawlDefine_1.EDangoBrawlTextKey.LevelDetailWinConditionTitle, e.WinCount), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), DangoBrawlDefine_1.EDangoBrawlTextKey.LevelDetailRetryCountTitle, e.MaxRetryCount), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), e.EnvironmentDesc); this.ieM.RefreshByData(DangoBrawlUtil_1.DangoBrawlUtil.BuildRetryHeartList(e.MaxRetryCount; this._7C)); this.reM?.RefreshByData(this.oeM(e.WinCount)))
    }
    oeM(t)
    {
        var i = [];
        for (let e = 0; e < t; e++)
        {
            var r = new DangoBrawlProgressItemData_1.DangoBrawlProgressItemData(e);
            r.IsWin = !0;
            r.IsLast = e === t - 1, i.push(r)
        }
        return i
    }
}
exports.DangoBrawlLevelDetailView = DangoBrawlLevelDetailView;
//# sourceMappingURL=DangoBrawlLevelDetailView.js.map
