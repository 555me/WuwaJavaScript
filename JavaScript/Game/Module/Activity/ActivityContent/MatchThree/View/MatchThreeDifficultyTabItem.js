"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeDifficultyTabItem = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
UiManager_1 = require("../../../../../Ui/UiManager");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
MatchThreeDefine_1 = require("../MatchThreeDefine");
class MatchThreeDifficultyTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.i_M = void 0;
        this.aui = !1;
        this.bbg = !0;
        this.r_M = 0;
        this.Lbg = e =>
        {
            this.i_M && 1 === e && UiManager_1.UiManager.GetViewByName("MatchThreeLevelDetailView")?.ChangeDifficultyIndex(this.GridIndex)
        };
        this.DiM = e =>
        {
            this.DSC()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Lbg]]
    }
    OnStart()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate; this.DiM)
    }
    SetNormalLevelId(e)
    {
        this.r_M = e
    }
    Refresh(e, t, i)
    {
        this.i_M = e;
        this.mGe();
        this.DSC()
    }
    SetToggleActive(e)
    {
        this.aui = e;
        this.Oqe()
    }
    mGe()
    {
        var e = 0 === this.i_M?.Difficulty ? MatchThreeDefine_1.DIFFICULTY_NORMAL_TEXT_ID : MatchThreeDefine_1.DIFFICULTY_HARD_TEXT_ID;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e)
    }
    DSC()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData();
        e && this.i_M && (this.bbg = this.i_M.Difficulty <= 0 || this.r_M <= 0 || e.CheckChallengeComplete(this.r_M); e = e.CheckChallengeComplete(this.i_M.Id); this.GetItem(2)?.SetUIActive(!this.bbg); this.GetItem(3)?.SetUIActive(e && this.bbg); this.GetItem(4)?.SetUIActive(!1); this.Oqe())
    }
    Oqe()
    {
        var e = this.GetExtendToggle(0);
        e && (e.bLockStateOnSelect = this.bbg; e.SetToggleState(this.aui ? 1 : 0))
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate; this.DiM)
    }
}
exports.MatchThreeDifficultyTabItem = MatchThreeDifficultyTabItem;
//# sourceMappingURL=MatchThreeDifficultyTabItem.js.map
