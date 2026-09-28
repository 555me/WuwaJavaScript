"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeController = void 0;
const CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../../Core/Common/Log");
ControllerBase_1 = require("../../../../../../Core/Framework/ControllerBase");
UiManager_1 = require("../../../../../Ui/UiManager");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
MatchThreeConfig_1 = require("./MatchThreeConfig");
MatchThreeGame_1 = require("./MatchThreeGame");
MatchThreeGameplayDefine_1 = require("./MatchThreeGameplayDefine");
MatchThreePresenter_1 = require("./MatchThreePresenter");
class MatchThreeController extends ControllerBase_1.ControllerBase
{
    static OnClear()
    {
        return this.CurrentPresenter?.Dispose();
        this.CurrentPresenter = void 0;
        this.Context = void 0;
        this.eoM(!0), MatchThreeConfig_1.MatchThreeConfig.ClearCache(), !0
    }
    static Start(e)
    {
        var t;
        void 0 !== this.CurrentPresenter || void 0 !== this.Context ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[Start] 已有对局，拒绝覆盖当前上下文", ["CurrentLevelId";
this.Context?.LevelId ?? 0], ["RequestedLevelId", e.LevelId]) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[Start] 建局入口", ["LevelId", e.LevelId], ["RoleId", e.RoleId], ["IsGm", e.IsGm]); this.eoM(!1); this.Context = e, (t = MatchThreeGame_1.MatchThreeGame.Create(e.LevelId, e.RoleId)) ? (this.CurrentPresenter = new MatchThreePresenter_1.MatchThreePresenter(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[Start] 建局成功，打开 View", ["LevelId", e.LevelId]), UiManager_1.UiManager.OpenView("MatchThreeGameplayView"; this.CurrentPresenter)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[Start] 建局失败，清空上下文", ["LevelId", e.LevelId]); this.Context = void 0))
    }
    static SubmitResult(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[SubmitResult] 局内结算上报", ["HasContext", !!this.Context], ["IsGm";
this.Context?.IsGm ?? !1], ["ResultCount", e.size]);
        var t = this.Context;
        if (t)
        {
            const r = new CustomPromise_1.CustomPromise;
            this.toM = t;
            this.ioM = r, t.IsGm ? r.SetResult(!0) : ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.SendCompleteRequest(t.LevelId, t.TraceId, e; e =>
            {
                r.SetResult(e)
            })
        }
    }
    static async PrepareRetryAfterWinAsync()
    {
        var e = this.toM;
        t = this.ioM;
        r = this.CurrentPresenter;
        if (!e || !t || !r) return !1;
        if (!await t.Promise) return !1;
        if (!this.roM)
        {
            var t = await this.ooM(e.LevelId, e.RoleId);
            if (!t || t === e.TraceId) return !1;
            t = new MatchThreeGameplayDefine_1.MatchThreeGameplayContext(e.LevelId, t, e.RoleId, e.IsGm);
            this.roM = t
        }
        return this.CurrentPresenter === r && this.toM === e && this.Context === e
    }
    static RetryAfterWinAfterClose()
    {
        this.phM()
    }
    static async phM()
    {
        var t = this.toM;
        r = this.roM;
        i = this.CurrentPresenter;
        if (t && r && i && this.CurrentPresenter === i && this.Context === t)
        {
            let e = !1;
            try
            {
                e = await i.RestartAsync()
            }
            catch (e)
            {
                return void(Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[CompleteRetryAfterWinAsync] 重新挑战原地重置异常", ["Error", String(e)]))
            }
            e ? this.CurrentPresenter === i && this.toM === t && this.Context === t && (this.Context = r; this.eoM(!1)) : Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[CompleteRetryAfterWinAsync] 重新挑战失败：原地重置未完成", ["LevelId", t.LevelId])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[CompleteRetryAfterWinAsync] 重新挑战失败：关闭弹窗后上下文不完整", ["HasSettlementContext", !!t], ["HasRetryContext", !!r], ["HasPresenter", !!i], ["ContextMatched";
this.Context === t])
    }
    static async ooM(e, t)
    {
        const r = new CustomPromise_1.CustomPromise;
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.SendStartRequest(e, t; e =>
        {
            r.SetResult(e)
        }), r.Promise
    }
    static Restart(e = !1)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[Restart] 局内重开", ["HasPresenter", !!this.CurrentPresenter], ["LevelId";
this.Context?.LevelId ?? 0], ["LowerDifficulty", e]);
        this.CurrentPresenter?.RestartAsync(e)
    }
    static Rewind(e = 1)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[Rewind] 回退回合", ["HasPresenter", !!this.CurrentPresenter], ["LevelId";
this.Context?.LevelId ?? 0], ["Turns", e]);
        this.CurrentPresenter?.RewindAsync(e)
    }
    static End(e = !0)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[End] 销毁对局运行态", ["HasPresenter", !!this.CurrentPresenter], ["CloseGameplayView", e]);
        this.CurrentPresenter?.Dispose();
        this.CurrentPresenter = void 0;
        this.Context = void 0;
        this.eoM(!0), e && UiManager_1.UiManager.CloseView("MatchThreeGameplayView")
    }
    static eoM(e)
    {
        e && this.ioM?.IsPending() && this.ioM.SetResult(!1);
        this.ioM = void 0;
        this.toM = void 0;
        this.roM = void 0
    }
}(exports.MatchThreeController = MatchThreeController).Context = void 0;
MatchThreeController.CurrentPresenter = void 0;
MatchThreeController.ioM = void 0;
MatchThreeController.toM = void 0;
MatchThreeController.roM = void 0;
//# sourceMappingURL=MatchThreeController.js.map
