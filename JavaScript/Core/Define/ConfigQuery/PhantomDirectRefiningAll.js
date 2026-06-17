"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPhantomDirectRefiningAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PhantomDirectRefining_1 = require("../Config/PhantomDirectRefining"),
    DB = "db_calabash.db",
    FILE = "h.葫芦.xlsx",
    TABLE = "PhantomDirectRefining",
    COMMAND = "select BinData from `PhantomDirectRefining`",
    KEY_PREFIX = "PhantomDirectRefiningAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomDirectRefiningAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomDirectRefiningAll.GetConfigList");
exports.configPhantomDirectRefiningAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (n = !0) => {
        var i;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), i =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (n) {
                var o = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(o);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), e
            }
            const e = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var t = void 0;
                if ([i, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !i)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                t = PhantomDirectRefining_1.PhantomDirectRefining.getRootAsPhantomDirectRefining(
                    new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                e.push(t)
            }
            return n && (o = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(o, e, e.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhantomDirectRefiningAll.js.map
