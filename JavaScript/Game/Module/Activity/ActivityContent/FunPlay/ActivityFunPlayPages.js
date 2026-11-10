"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityFunPlayPages = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
ActivityFunPlayDefine_1 = require("./ActivityFunPlayDefine");
class ActivityFunPlayPages extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.tPe = void 0;
        this.psd = 0;
        this.vsd = 0;
        this.ysd = void 0;
        this.Ssd = () => new ActivityFunPlayPage;
        this.rHt = () =>
        {
            this.psd - 1 < 0 || (this.psd--; this.I3e(); this.Msd(this.psd); this.tPe?.SelectGridProxy(this.psd, !0))
        };
        this.nHt = () =>
        {
            var i = ModelManager_1.ModelManager.ActivityFunPlayModel.GetCurrentChallengeData();
            i && (i = i.GetSharpComments(); this.psd + 1 > i.length - 1 || (this.psd++; this.I3e(); this.Msd(this.psd); this.tPe?.SelectGridProxy(this.psd, !0)))
        };
        this.Msd = i =>
        {
            var t;
            s = ModelManager_1.ModelManager.ActivityFunPlayModel.GetCurrentChallengeData();
            s && (t = s.GetSharpComments(); this.Esd(i, t.length); t = t[i], [i, s] = (this.vsd = t.CommentId; this.SetTextureByPath(t.RoleHeadPath; this.GetTexture(7)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), t.RoleName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.Comment); s.GetFinishMonthAndDay()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), t.TimeTxt, i, s); this.SetTextureByPath(t.PhotoPath; this.GetTexture(12)); this.aMy(t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[11, UE.UIHorizontalLayout], [0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UITexture], [8, UE.UIText], [9, UE.UIText], [10, UE.UIText], [12, UE.UITexture], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem]];
        this.BtnBindInfo = [[3;
this.rHt], [4;
this.nHt]]
    }
    OnStart()
    {
        this.HOe()
    }
    HOe()
    {
        this.tPe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(11); this.Ssd)
    }
    Refresh(i)
    {
        var t = ModelManager_1.ModelManager.ActivityFunPlayModel.GetCurrentChallengeData();
        if (t)
        {
            const e = t.GetSharpComments();
            var s = e.length <= 0;
            if (this.GetItem(1).SetUIActive(!s); this.GetItem(5).SetUIActive(s); this.GetItem(6).SetUIActive(!s); this.GetText(10).SetUIActive(!s); this.GetItem(13).SetUIActive(s); this.aMy(void 0), s) LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "Activity_105900001_Lock");
            else
            {
                const e = t.GetSharpComments();
                this.psd = i ? 0 : e.findIndex(i => i.CommentId === this.vsd), -1 === this.psd && (this.psd = 0);
                this.Msd(this.psd);
                this.RefreshPageDotLayout(e)
            }
        }
    }
    RefreshPageDotLayout(i)
    {
        this.GetHorizontalLayout(11).RootUIComp.SetUIActive(1 < i.length), 1 < i.length && this.tPe?.RefreshByData(i, () =>
        {
            this.tPe?.SelectGridProxy(this.psd, !0)
        })
    }
    aMy(i)
    {
        var i = i?.VarState;
        t = i === ActivityFunPlayDefine_1.FUN_PLAY_VAR_STATE_NORMAL;
        i = void 0 !== i && i >= ActivityFunPlayDefine_1.FUN_PLAY_VAR_STATE_ABNORMAL_MIN;
        this.GetItem(14).SetUIActive(i);
        this.GetItem(15).SetUIActive(t)
    }
    Esd(i, t)
    {
        this.GetButton(3).RootUIComp.SetUIActive(0 < i);
        this.GetButton(4).RootUIComp.SetUIActive(i < t - 1)
    }
    SetParentSequence(i)
    {
        this.ysd = i
    }
    I3e()
    {
        this.ysd?.HasSequenceNameInPlaying("Switch1") && this.ysd?.StopSequenceByKey("Switch1", !1, !0);
        this.ysd?.PlaySequence("Switch1")
    }
}
exports.ActivityFunPlayPages = ActivityFunPlayPages;
class ActivityFunPlayPage extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    Refresh()
    {
        this.OnDeselected()
    }
    OnSelected()
    {
        this.GetItem(0).SetUIActive(!0)
    }
    OnDeselected()
    {
        this.GetItem(0).SetUIActive(!1)
    }
}
//# sourceMappingURL=ActivityFunPlayPages.js.map
