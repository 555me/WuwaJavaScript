"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EncirclePlayLevelController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiManager_1 = require("../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
RewardData_1 = require("../../../ItemReward/RewardData/RewardData");
ActivityEncircleController_1 = require("./ActivityEncircleController");
EncirclePlayDataManager_1 = require("./EncirclePlayDataManager");
EncircleUtils_1 = require("./EncircleUtils");
class EncirclePlayLevelController
{

    constructor()
    {

        this.rxg = new EncirclePlayDataManager_1.EncirclePlayDataManager;
        this.hbg = {

[0]: 1,
            1: 2,
            2: 3,
            3: 0
        };
        this.lbg = {

[0]: () =>
            {

                this._bg()
            },
            1: () =>
            {

                this.ubg()
            },
            2: () =>
            {

                this.cbg()
            },
            3: () =>
            {

                this.dbg()
            }
        };
        this.G2e = 0;
        this.KDo = 0;
        this.hFg = 0;
        this.jv1 = 0;
        this._Dt = 0;
        this.hyc = 0;
        this.oxg = 0;
        this.gqg = -1;
        this.i$g = !1
    }
    static GetInstance()
    {

        return this.Me || (this.Me = new EncirclePlayLevelController);
        this.Me
    }
    GetCurrentDifficulty()
    {

        return this.KDo
    }
    GetCurrentRound()
    {

        return this.jv1
    }
    GetGmLog()
    {

        return this.i$g
    }
    GetTotalRound()
    {

        return this.jv1 + this.oxg
    }
    SetGmLog(e)
    {

        this.i$g = e
    }
    fbg()
    {

        var e = this.hbg[this.G2e];
        return void 0 !== e && (this.G2e = e; this.gbg(), !0)
    }
    Cbg(e, t)
    {

        return !!this.rxg.CheckCanAddObstacle(e, t) && (this.rxg.AddObstacle(e, t), !0)
    }
    ClickMapItem(e, t)
    {

        return 0 === this.G2e && !!this.Cbg(e, t) && (this.IncreaseRound(); this.fbg(), !0)
    }
    pbg()
    {

        var e;
        t = ConfigManager_1.ConfigManager.ActivityEncircleConfig?.GetEncircleGroup(this._Dt);
        if (!t.ReduceDiffCnt) return !1;
        let i = !1;
        r = 0;
        for (let e = this.KDo; e < t.ReduceDiffCnt.length; e++)
        {

            var s = t.ReduceDiffCnt[e];
            this.hFg >= s && (r = e + 1; i = !0)
        }
        return i && ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(437)).FunctionMap.set(1, () =>
        {

            this.vbg()
        }), e.FunctionMap.set(2, () =>
        {

            this.KDo = r;
            var e = Protocol_1.Aki.Protocol.Xvg.create();
            e.e8n = this.hyc, ActivityEncircleController_1.ActivityEncircleController.SendEnterRequest(e, () =>
            {

                this.vbg()
            })
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)), i
    }
    GetCurrentChallengeId()
    {

        return this.hyc
    }
    GetLimitWallByPosKey(e)
    {

        return this.rxg.GetLimitWall(e)
    }
    EnterPlay(e, t)
    {

        var i = Protocol_1.Aki.Protocol.Xvg.create();
        i.e8n = t, ActivityEncircleController_1.ActivityEncircleController.SendEnterRequest(i, () =>
        {

            this.x3t(e, t)
        })
    }
    x3t(e, t)
    {

        this._Dt = e;
        this.hyc = t;
        this.KDo = 0;
        this.ClearMap();
        e = {

            Hexes: this.rxg.InitHexMap(t),
            Height: this.rxg.GetMapHeight(),
            Width: this.rxg.GetMapWidth()
        };
        UiManager_1.UiManager.OpenView("EncirclePlayView", e, () =>
        {

            this.TryShowMonsterMoveEffect()
        })
    }
    ClearMap()
    {

        this.G2e = 0;
        this.jv1 = 0;
        this.hFg = 0;
        this.oxg = 0;
        this.gqg = TimeUtil_1.TimeUtil.GetServerTime();
        this.rxg.Clear()
    }
    gbg()
    {

        var e = this.lbg[this.G2e];
        e && e()
    }
    _bg()
    {

        this.TryShowMonsterMoveEffect()
    }
    TryShowMonsterMoveEffect()
    {

        this.rxg.TryShowMonsterMoveEffect()
    }
    ShowItemMoveEffect(e, t)
    {

        var i = UiManager_1.UiManager.GetViewByName("EncirclePlayView");
        i && i.ShowItemMoveEffect(EncircleUtils_1.EncircleUtils.HexPosToKey(e), t)
    }
    IncreaseRound()
    {

        this.jv1 += 1;
        var e = UiManager_1.UiManager.GetViewByName("EncirclePlayView");
        e && e.SetCurrentStepText(this.jv1)
    }
    IncreaseDifficultyRound()
    {

        this.oxg += 1;
        var e = UiManager_1.UiManager.GetViewByName("EncirclePlayView");
        e && e.SetDifficultyStepTxt(this.oxg)
    }
    ExecuteWin()
    {

        this.Mbg()
    }
    Ebg()
    {

        const e = new RewardData_1.RewardData;
        var t = {

            ViewName: "EncircleResultView",
            IsSuccess: !1,
            Type: 1,
            Score: this.jv1 + this.oxg
        };
        e.SetRewardInfo(t), ActivityEncircleController_1.ActivityEncircleController.SendCompleteRequest(this.Cqg(0), () =>
        {

            UiManager_1.UiManager.OpenView("EncircleResultView", e)
        })
    }
    pPg()
    {

        var e = new RewardData_1.RewardData;
        t = {

            ViewName: "EncircleResultView",
            IsSuccess: !0,
            Type: 1,
            Score: this.jv1 + this.oxg,
            RecordScore: ActivityEncircleController_1.ActivityEncircleController.GetEncircleData().GetChallengeRecord(this.hyc)
        };
        e.SetRewardInfo(t), UiManager_1.UiManager.OpenView("EncircleResultView", e)
    }
    Mbg()
    {

        var e = ActivityEncircleController_1.ActivityEncircleController.GetEncircleData();
        e && e.CheckChallengeComplete(this.hyc) && this.pPg(), ActivityEncircleController_1.ActivityEncircleController.SendCompleteRequest(this.Cqg(1), () =>
        {

            this.ClearMap()
        })
    }
    SetAllMonsterDead()
    {

        var e = UiManager_1.UiManager.GetViewByName("EncirclePlayView");
        e && e.SetAllMonsterDead(this.rxg.GetAllMonsterId())
    }
    CloseEncircle()
    {

        ActivityEncircleController_1.ActivityEncircleController.SendCompleteRequest(this.Cqg(2), () =>
        {

            UiManager_1.UiManager.CloseView("EncirclePlayView")
        })
    }
    ResetEncircle()
    {

        var e = Protocol_1.Aki.Protocol.Xvg.create();
        e.e8n = this.hyc, ActivityEncircleController_1.ActivityEncircleController.SendEnterRequest(e, () =>
        {

            this.hFg += 1;
            this.pbg() || this.vbg()
        })
    }
    vbg()
    {

        this.G2e = 0;
        this.jv1 = 0;
        this.oxg = 0;
        this.gqg = TimeUtil_1.TimeUtil.GetServerTime();
        this.rxg.Clear();
        var e = this.rxg.InitHexMap(this.hyc);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.EncircleReset, e);
        this.TryShowMonsterMoveEffect()
    }
    ChangeViewMapType(e, t, i)
    {

        var r = UiManager_1.UiManager.GetViewByName("EncirclePlayView");
        r && r.ChangeEncircleMap(e, t, i)
    }
    ubg()
    {

        this.rxg.TryMoveMonster() || this.SetAllMonsterDead()
    }
    cbg()
    {

        this.Ibg();
        this.Tbg() ? this.Ebg() : this.fbg()
    }
    TryPushMoveToNextState()
    {

        1 === this.G2e && this.fbg()
    }
    SetMonsterDead(e)
    {

        var t = UiManager_1.UiManager.GetViewByName("EncirclePlayView");
        t && t.SetMonsterDead(e)
    }
    dbg()
    {

        this.fbg()
    }
    Tbg()
    {

        return this.rxg.CheckMonsterEscape()
    }
    GetNextState()
    {

        return this.hbg[this.G2e]
    }
    Ibg()
    {

        this.rxg.PushWallLimit()
    }
    CheckIsBoundary(e)
    {

        return this.rxg.CheckIsBoundary(e)
    }
    Cqg(e)
    {

        var t = Protocol_1.Aki.Protocol.zvg.create();
        return t.e8n = this.hyc;
        t.sT_ = this.jv1 + this.oxg;
        t.j7n = e;
        t.Ykg = 0 < this.KDo;
        t.Jkg = TimeUtil_1.TimeUtil.GetServerTime() - this.gqg, t
    }
}
exports.EncirclePlayLevelController = EncirclePlayLevelController;
//# sourceMappingURL=EncirclePlayLevelController.js.map
