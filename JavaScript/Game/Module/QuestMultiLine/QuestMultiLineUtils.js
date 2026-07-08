"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestMultiLineUtils = void 0;
const UE = require("ue");
ModelManager_1 = require("../../Manager/ModelManager");
QuestMultiLineConfig_1 = require("./QuestMultiLineConfig");
class QuestMultiLineUtils
{
    static ClampValue(e, t, i)
    {
        return Math.max(t, Math.min(i, e))
    }
    static GetComponentIconTexture(e)
    {
        return this.GetIconForGender(e.ComponentIcon)
    }
    static IsMultiPersonAvatar(e)
    {
        return e.ComponentIcon.length <= 0
    }
    static IsComponentClickable(e)
    {
        return 1 === e.Type || 3 === e.Type
    }
    static GetMultiPersonAvatarTexture(e)
    {
        return this.GetIconForGender(e.MultiPersonAvatar)
    }
    static GetIconForGender(e)
    {
        var t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        return e.length < 2 || 2 === t ? e[0] : e[t]
    }
    static GetBranchPageComponents(e)
    {
        if (!e) return [];
        e = e.BranchData;
        if (!e) return [];
        var t = [];
        for (const i of e)
            for (const n of i.Components) t.push(n);
        return t
    }
    static GetBranchPageFightAreas(e)
    {
        var t = new Map;
        if (e)
        {
            e = e.BranchData;
            if (e)
                for (const i of e)
                    for (const n of i.FightingAreas) t.set(n, !0)
        }
        return t
    }
    static IsBranchSelectTimePoint(e)
    {
        if (e.IsBranchTimePoint)
        {
            e = e.BranchPage;
            e = QuestMultiLineConfig_1.QuestMultiLineConfig.GetBranchPageConfigById(e);
            if (e)
            {
                var t = ModelManager_1.ModelManager.QuestNewModel;
                if (t)
                    for (const n of e.QuestNodes)
                    {
                        var i = t.GetQuest(n.X);
                        if (i)
                        {
                            i = i.Tree?.GetNode(n.Y);
                            if (i && i.IsProcessing) return !0
                        }
                    }
            }
        }
        return !1
    }
    static IsComponentFinish(e)
    {
        var t, i;
        e = e.BranchFinishQuestNode;
        return e.length <= 0 || (i = e[0]; e = e[1], !!(t = ModelManager_1.ModelManager.QuestNewModel) && !!(t = t.GetQuest(i)) && !!(i = t.Tree?.GetNode(e)) && i.IsSuccess)
    }
    static GetUnlockTimePointData(e)
    {
        var t = [];
        for (const i of e)
            if (t.push(i), !i.IsUnLock) return t;
        return t
    }
    static GetNextTimePoint(e)
    {
        var t = ModelManager_1.ModelManager.QuestMultiLineModel.GetQuestTimePoints();
        e = t.indexOf(e);
        return 0 <= e && e < t.length - 1 ? t[e + 1] : void 0
    }
    static PointArrayToVectorArray(e)
    {
        var t = UE.NewArray(UE.Vector2D);
        for (const i of e) t.Add(new UE.Vector2D(i.X, i.Y));
        return t
    }
    static GetPointSpritePath(e)
    {
        return e.IsUnLock ? QuestMultiLineUtils.IsBranchSelectTimePoint(e) ? "/Game/Aki/UI/UIResources/UiMissionMap/Atlas/SP_TimeBtnPointSubNor.SP_TimeBtnPointSubNor" : "/Game/Aki/UI/UIResources/UiMissionMap/Atlas/SP_TImeBtnPointNor.SP_TImeBtnPointNor" : "/Game/Aki/UI/UIResources/UiMissionMap/Atlas/SP_TImeBtnPointLock.SP_TImeBtnPointLock"
    }
    static GetPointSpritePaths(e)
    {
        return e.IsUnLock ? e.IsBranchNode ?
        {
            Idle: "/Game/Aki/UI/UIResources/UiMissionMap/Atlas/SP_TimeBtnPointSubNor.SP_TimeBtnPointSubNor",
            Hover: "/Game/Aki/UI/UIResources/UiMissionMap/Atlas/SP_TimeBtnPointSubHold.SP_TimeBtnPointSubHold",
            Pressed: "/Game/Aki/UI/UIResources/UiMissionMap/Atlas/SP_TimeBtnPointSubPress.SP_TimeBtnPointSubPress",
            Selected: "/Game/Aki/UI/UIResources/UiMissionMap/Atlas/SP_TimeBtnPointSubSele.SP_TimeBtnPointSubSele"
        } :
        {
            Idle: "/Game/Aki/UI/UIResources/UiMissionMap/Atlas/SP_TImeBtnPointNor.SP_TImeBtnPointNor",
            Hover: "/Game/Aki/UI/UIResources/UiMissionMap/Atlas/SP_TimeBtnPointHold.SP_TimeBtnPointHold",
            Pressed: "/Game/Aki/UI/UIResources/UiMissionMap/Atlas/SP_TimeBtnPointPress.SP_TimeBtnPointPress",
            Selected: "/Game/Aki/UI/UIResources/UiMissionMap/Atlas/SP_TimeBtnPointSele.SP_TimeBtnPointSele"
        } :
        {
            Idle: "/Game/Aki/UI/UIResources/UiMissionMap/Atlas/SP_TImeBtnPointLock.SP_TImeBtnPointLock",
            Hover: "/Game/Aki/UI/UIResources/UiMissionMap/Atlas/SP_TImeBtnPointLock.SP_TImeBtnPointLock",
            Pressed: "/Game/Aki/UI/UIResources/UiMissionMap/Atlas/SP_TImeBtnPointLock.SP_TImeBtnPointLock",
            Selected: "/Game/Aki/UI/UIResources/UiMissionMap/Atlas/SP_TImeBtnPointLock.SP_TImeBtnPointLock"
        }
    }
}
exports.QuestMultiLineUtils = QuestMultiLineUtils;
//# sourceMappingURL=QuestMultiLineUtils.js.map
