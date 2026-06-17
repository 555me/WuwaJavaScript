"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configImmersiveMouseAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    ImmersiveMouse_1 = require("../Config/ImmersiveMouse"),
    DB = "db_input_settings.db",
    FILE = "s.输入配置.xlsx",
    TABLE = "ImmersiveMouse",
    COMMAND = "select BinData from `ImmersiveMouse`",
    KEY_PREFIX = "ImmersiveMouseAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configImmersiveMouseAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configImmersiveMouseAll.GetConfigList");
exports.configImmersiveMouseAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o = !0) => {
        var i;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), i =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var e = KEY_PREFIX + ")";
                const t = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (t) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), t
            }
            const t = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var n = void 0;
                if ([i, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !i)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                n = ImmersiveMouse_1.ImmersiveMouse.getRootAsImmersiveMouse(new byte_buffer_1.ByteBuffer(
                    new Uint8Array(n.buffer)));
                t.push(n)
            }
            return o && (e = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(e, t, t.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ImmersiveMouseAll.js.map
