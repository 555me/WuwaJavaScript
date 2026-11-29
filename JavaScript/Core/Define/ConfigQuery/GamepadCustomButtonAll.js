"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configGamepadCustomButtonAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
GamepadCustomButton_1 = require("../Config/GamepadCustomButton");
DB = "db_skillbutton.db";
FILE = "j.技能按钮.xlsx";
TABLE = "GamepadCustomButton";
COMMAND = "select BinData from `GamepadCustomButton`";
KEY_PREFIX = "GamepadCustomButtonAll";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configGamepadCustomButtonAll.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configGamepadCustomButtonAll.GetConfigList");
exports.configGamepadCustomButtonAll = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o = !0) =>
    {
        var t;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(); t = ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair))
        {
            if (o)
            {
                var n = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            const e = new Array;
            for (;;)
            {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                i = GamepadCustomButton_1.GamepadCustomButton.getRootAsGamepadCustomButton(new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                e.push(i)
            }
            return o && (n = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(n, e, e.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=GamepadCustomButtonAll.js.map
