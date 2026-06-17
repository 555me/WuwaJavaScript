"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommonTouchUiEditDataFacade = void 0;
const Log_1 = require("../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../Core/Net/Net");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
class CommonTouchUiEditDataFacade
{

    constructor()
    {

        this.hs = 0;
        this.NQ = new Map;
        this.K_C = new Map;
        this.wZt = void 0;
        this.Dcf = void 0;
        this.MinTouchMoveDifference = 0;
        this.MaxTouchMoveDifference = 0;
        this.MaxTouchMoveValue = 0;
        this.MinTouchMoveValue = 0;
        this.ControlScaleRate = 0;
        this.oJc = e =>
        {

            if (e.THc)
            {

                this.NQ.clear();
                this.K_C.clear(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("TouchUiEdit", 95, "收到改键数据更新");
                for (const r of e.THc)
                {

                    var o = r.s5n;
                    t = ConfigManager_1.ConfigManager.CommonTouchUiEditConfig.GetConfigById(o);
                    t = {

                        StorageId: o,
                        OffsetX: r.E8n,
                        OffsetY: r.y8n,
                        Scale: r.M8n,
                        Alpha: r.S8n,
                        HierarchyIndex: r.I8n,
                        Editable: t.Editable,
                        DefaultSelect: t.IsDefaultSelected,
                        ShouldCheckOverlap: t.IsCheckOverlap
                    };
                    this.NQ.set(o, t);
                    this.K_C.set(o, t)
                }
            }
        }
    }
    Init()
    {

        this.MinTouchMoveDifference = CommonParamById_1.configCommonParamById.GetIntConfig("MinTouchMoveDifference");
        this.MaxTouchMoveDifference = CommonParamById_1.configCommonParamById.GetIntConfig("MaxTouchMoveDifference");
        this.MaxTouchMoveValue = CommonParamById_1.configCommonParamById.GetFloatConfig("MaxTouchMoveValue");
        this.MinTouchMoveValue = CommonParamById_1.configCommonParamById.GetFloatConfig("MinTouchMoveValue");
        this.ControlScaleRate = CommonParamById_1.configCommonParamById.GetFloatConfig("ControlScaleRate"), Net_1.Net.Register(24830; this.oJc)
    }
    Clear()
    {

        this.NQ.clear();
        this.K_C.clear();
        this.wZt = void 0, Net_1.Net.UnRegister(24830)
    }
    SetGroup(e)
    {

        this.hs = e;
        this.wZt = ConfigManager_1.ConfigManager.CommonTouchUiEditConfig.GetConfigListByEditGroup(this.hs);
        this.Dcf = ConfigManager_1.ConfigManager.CommonTouchUiEditConfig.GetGroupConfigById(this.hs)
    }
    GetGroupConfig()
    {

        return this.Dcf
    }
    GetResIdList()
    {

        var e = new Set;
        if (!this.wZt) return [];
        for (const o of this.wZt) e.add(o.PanelResId);
        return Array.from(e)
    }
    GetStorageId(e, o)
    {

        if (this.wZt)
            for (const t of this.wZt)
                if (t.PanelResId === e && t.ItemIndex === o) return t.Id;
        return 0
    }
    GetResPair(e)
    {

        e = ConfigManager_1.ConfigManager.CommonTouchUiEditConfig.GetConfigById(e);
        if (e) return [e.PanelResId, e.ItemIndex]
    }
    GetDefaultData(e, o)
    {

        e = this.GetStorageId(e, o);
        if (e)
        {

            o = ConfigManager_1.ConfigManager.CommonTouchUiEditConfig.GetConfigById(e);
            if (o) return {

                StorageId: e,
                OffsetX: o.SourceOffsetX,
                OffsetY: o.SourceOffsetY,
                Scale: o.SourceSize,
                Alpha: o.SourceAlpha,
                HierarchyIndex: o.SourceHierarchyIndex,
                Editable: o.Editable,
                DefaultSelect: o.IsDefaultSelected,
                ShouldCheckOverlap: o.IsCheckOverlap
            }
        }
    }
    SaveData(t)
    {

        var e = [];
        for (const r of t) 0 !== r.StorageId && (this.NQ.set(r.StorageId, r), e.push(
        {

            s5n: r.StorageId,
            M8n: r.Scale,
            E8n: r.OffsetX,
            y8n: r.OffsetY,
            S8n: r.Alpha,
            T8n: r.HierarchyIndex,
            I8n: r.HierarchyIndex
        }));
        var o = Protocol_1.Aki.Protocol.oHc.create();
        o.v8n = e, Net_1.Net.Call(29996, o; e =>
        {

            e = ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 18091);
            if (!e)
            {

                Log_1.Log.CheckDebug() && Log_1.Log.Debug("TouchUiEdit", 95, "保存改键数据成功");
                this.K_C.clear();
                for (const o of t) this.K_C.set(o.StorageId,
                {

                    ...o
                });
                ModelManager_1.ModelManager.BattleUiModel?.PureModeData?.IsOpen ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("SaveButtonPureMode") : ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("SaveButton")
            }
        })
    }
    GetData(e, o)
    {

        var t = this.GetStorageId(e, o);
        return this.NQ.get(t) ?? this.GetDefaultData(e, o)
    }
    ResetEditData()
    {

        this.NQ.clear();
        for (var [, e] of this.K_C)
        {

            e = {

                ...e
            };
            this.NQ.set(e.StorageId, e)
        }
    }
}
exports.CommonTouchUiEditDataFacade = CommonTouchUiEditDataFacade;
//# sourceMappingURL=CommonTouchUiEditDataFacade.js.map
